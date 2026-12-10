import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ReactorFallbackSvg } from './ReactorFallbackSvg';

export interface HeroReactorCanvasProps {
  reducedMotion: boolean;
  onCorePulse?: () => void;
}

// Reusable module-scope math objects (zero GC in render loop)
const _camTarget = new THREE.Vector3(0.15, 0.12, 0);
const _currentLookAt = new THREE.Vector3(0.15, 0.12, 0);
const _dummyObj = new THREE.Object3D();

interface RenderCapability {
  supported: boolean;
  isSoftwareGl: boolean;
  isLowEnd: boolean;
}

function detectRenderCapability(): RenderCapability {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) {
      return { supported: false, isSoftwareGl: true, isLowEnd: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    const isNarrowViewport = typeof window !== 'undefined' && window.innerWidth < 768;
    const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
    const mem =
      typeof navigator !== 'undefined'
        ? ((navigator as { deviceMemory?: number }).deviceMemory ?? 4)
        : 4;

    const isLowEnd = isSoftwareGl || isNarrowViewport || cores <= 4 || mem <= 4;
    return { supported: true, isSoftwareGl, isLowEnd };
  } catch {
    return { supported: false, isSoftwareGl: true, isLowEnd: true };
  }
}

export const HeroReactorCanvas: React.FC<HeroReactorCanvasProps> = ({
  reducedMotion,
  onCorePulse,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);

  const overdriveRef = useRef(0);
  const onCorePulseRef = useRef(onCorePulse);

  useEffect(() => {
    onCorePulseRef.current = onCorePulse;
  }, [onCorePulse]);

  useEffect(() => {
    if (reducedMotion) {
      setFallbackMode(true);
      return;
    }

    const { supported, isSoftwareGl, isLowEnd } = detectRenderCapability();
    if (!supported) {
      setFallbackMode(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let frameId = 0;
    let isVisible = true;
    let isPageActive = typeof document !== 'undefined' ? !document.hidden : true;
    let lastRenderTimestamp = 0;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isNarrow = width < 768;
    const baseZ = isNarrow ? 10.6 : 8.6;

    // Scene & Fog
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030306);
    scene.fog = new THREE.FogExp2(0x030306, 0.032);

    // Camera starts immediately in final hero framing (no intro delay)
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
    camera.position.set(0.0, 0.65, baseZ);
    _currentLookAt.set(0.15, 0.12, 0);
    camera.lookAt(_currentLookAt);

    // Renderer tuned for device capability
    const useShadows = !isLowEnd && !isSoftwareGl;
    const useBloom = !isLowEnd && !isSoftwareGl;
    const dprCap = isSoftwareGl ? 1 : isLowEnd ? 1.35 : 1.75;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, dprCap);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl && !isLowEnd,
      powerPreference: isLowEnd ? 'default' : 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = useShadows;
    if (useShadows) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    // Studio Environment Map only on capable desktop GPUs to save mobile startup time
    let envTarget: THREE.WebGLRenderTarget | null = null;
    if (!isLowEnd && !isSoftwareGl) {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envTarget.texture;
      roomEnv.dispose();
      pmremGenerator.dispose();
    }

    // Post-processing (Bloom only on high-end non-mobile GPUs)
    let composer: EffectComposer | null = null;
    let bloomPass: UnrealBloomPass | null = null;
    if (useBloom) {
      composer = new EffectComposer(renderer);
      const renderPass = new RenderPass(scene, camera);
      composer.addPass(renderPass);
      bloomPass = new UnrealBloomPass(new THREE.Vector2(width, height), 0.72, 0.5, 0.7);
      composer.addPass(bloomPass);
    }

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // ---------------------------------------------------------
    // 1. Lighting Rig (3-point + Reactor Core Pulse Light)
    // ---------------------------------------------------------
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x1e1b4b, isLowEnd ? 0.85 : 0.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0x7dd3fc, isLowEnd ? 2.1 : 1.9);
    keyLight.position.set(5.5, 7.5, 5.5);
    if (useShadows) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(512, 512);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 26;
      keyLight.shadow.camera.left = -7;
      keyLight.shadow.camera.right = 7;
      keyLight.shadow.camera.top = 7;
      keyLight.shadow.camera.bottom = -7;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa855f7, 2.2);
    rimLight.position.set(-6.5, 3.0, -5.0);
    scene.add(rimLight);

    const corePointLight = new THREE.PointLight(0x00d4ff, 6.2, 22, 1.8);
    corePointLight.position.set(1.25, 0.45, -1.1);
    scene.add(corePointLight);

    const purpleCoreLight = new THREE.PointLight(0x9333ea, 4.2, 18, 1.8);
    purpleCoreLight.position.set(1.55, 0.1, -1.4);
    scene.add(purpleCoreLight);

    // ---------------------------------------------------------
    // 2. Shared PBR Materials
    // ---------------------------------------------------------
    const brushedTitaniumMat = trackMat(
      isLowEnd
        ? new THREE.MeshStandardMaterial({
            color: 0x26314a,
            metalness: 0.78,
            roughness: 0.28,
          })
        : new THREE.MeshPhysicalMaterial({
            color: 0x20273b,
            metalness: 0.92,
            roughness: 0.19,
            anisotropy: 0.65,
            clearcoat: 0.4,
            clearcoatRoughness: 0.18,
          }),
    );

    const matteCarbonMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b0e18,
        metalness: 0.25,
        roughness: 0.68,
      }),
    );

    const cyanEmissiveMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x00d4ff,
        emissive: 0x00d4ff,
        emissiveIntensity: useBloom ? 2.6 : 1.75,
        roughness: 0.2,
        metalness: 0.1,
      }),
    );

    const purpleEmissiveMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0x9333ea,
        emissiveIntensity: useBloom ? 2.2 : 1.6,
        roughness: 0.25,
        metalness: 0.1,
      }),
    );

    // Avoid costly glass transmission pass on mobile/low-end
    const sapphireShellMat = trackMat(
      isLowEnd || isSoftwareGl
        ? new THREE.MeshStandardMaterial({
            color: 0x7dd3fc,
            metalness: 0.15,
            roughness: 0.14,
            transparent: true,
            opacity: 0.22,
            depthWrite: false,
          })
        : new THREE.MeshPhysicalMaterial({
            color: 0x7dd3fc,
            metalness: 0.0,
            roughness: 0.06,
            transmission: 0.84,
            transparent: true,
            opacity: 1,
            ior: 1.5,
            thickness: 0.7,
            clearcoat: 0.85,
            depthWrite: false,
          }),
    );

    // ---------------------------------------------------------
    // 3. Floating Energy Reactor (Geometry-optimized)
    // ---------------------------------------------------------
    const reactorGroup = new THREE.Group();
    reactorGroup.position.set(1.25, 0.45, -1.1);
    scene.add(reactorGroup);

    const plasmaShaderMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPulse: { value: 0 },
          uColorA: { value: new THREE.Color(0x00d4ff) },
          uColorB: { value: new THREE.Color(0x9333ea) },
          uColorCore: { value: new THREE.Color(0xe0f7ff) },
        },
        vertexShader: `
          varying vec3 vNormal;
          varying vec3 vWorldPos;
          varying vec3 vLocalPos;
          uniform float uTime;
          uniform float uPulse;

          void main() {
            vLocalPos = position;
            float wave = sin(position.x * 3.6 + uTime * 2.2) * cos(position.y * 3.6 - uTime * 1.8) * (0.04 + uPulse * 0.05);
            vec3 displaced = position + normal * wave;
            vNormal = normalize(normalMatrix * normal);
            vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
            vWorldPos = worldPos.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPos;
          }
        `,
        fragmentShader: `
          varying vec3 vNormal;
          varying vec3 vWorldPos;
          varying vec3 vLocalPos;
          uniform float uTime;
          uniform float uPulse;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uColorCore;

          void main() {
            vec3 viewDir = normalize(cameraPosition - vWorldPos);
            float fresnel = pow(1.0 - max(0.0, dot(viewDir, normalize(vNormal))), 2.2);

            float arc1 = sin(vLocalPos.x * 5.0 + vLocalPos.y * 4.0 + uTime * 3.2);
            float arc2 = cos(vLocalPos.z * 5.5 - vLocalPos.y * 3.0 - uTime * 2.5);
            float plasma = smoothstep(-0.2, 0.85, arc1 * 0.5 + arc2 * 0.5);

            vec3 base = mix(uColorB, uColorA, plasma);
            vec3 finalColor = mix(base, uColorCore, fresnel * 0.85 + uPulse * 0.4);
            float energyBoost = 1.35 + fresnel * 1.2 + uPulse * 0.9;
            gl_FragColor = vec4(finalColor * energyBoost, 1.0);
          }
        `,
      }),
    );

    const coreSeg = isLowEnd ? 22 : 32;
    const plasmaCoreMesh = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.95, coreSeg, coreSeg)),
      plasmaShaderMat,
    );
    reactorGroup.add(plasmaCoreMesh);

    const harmonicCageGeo = trackGeo(new THREE.IcosahedronGeometry(1.18, 1));
    const harmonicCageEdges = trackGeo(new THREE.EdgesGeometry(harmonicCageGeo));
    const harmonicCageMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.72,
      }),
    );
    const harmonicCage = new THREE.LineSegments(harmonicCageEdges, harmonicCageMat);
    reactorGroup.add(harmonicCage);

    const glassSeg = isLowEnd ? 18 : 26;
    const outerGlassSphere = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(1.36, glassSeg, glassSeg)),
      sapphireShellMat,
    );
    outerGlassSphere.renderOrder = 2;
    reactorGroup.add(outerGlassSphere);

    const torusRadSeg = isLowEnd ? 12 : 16;
    const torusTubSeg = isLowEnd ? 48 : 68;

    // Gimbal Ring 1
    const gimbalRing1 = new THREE.Group();
    const ring1Torus = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.88, 0.085, torusRadSeg, torusTubSeg)),
      brushedTitaniumMat,
    );
    ring1Torus.castShadow = useShadows;
    gimbalRing1.add(ring1Torus);

    const ring1Glow = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.78, 0.018, 8, torusTubSeg)),
      cyanEmissiveMat,
    );
    gimbalRing1.add(ring1Glow);

    const pylonShape = new THREE.Shape();
    pylonShape.moveTo(-0.08, -0.14);
    pylonShape.lineTo(0.08, -0.14);
    pylonShape.lineTo(0.05, 0.18);
    pylonShape.lineTo(-0.05, 0.18);
    pylonShape.closePath();

    const pylonGeo = trackGeo(
      new THREE.ExtrudeGeometry(pylonShape, {
        depth: 0.14,
        bevelEnabled: !isLowEnd,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 1,
      }),
    );
    pylonGeo.center();

    const pylonCount = 8;
    const pylonInstanced = new THREE.InstancedMesh(pylonGeo, brushedTitaniumMat, pylonCount);
    for (let i = 0; i < pylonCount; i++) {
      const angle = (i / pylonCount) * Math.PI * 2;
      _dummyObj.position.set(Math.cos(angle) * 1.94, Math.sin(angle) * 1.94, 0);
      _dummyObj.rotation.set(0, 0, angle - Math.PI / 2);
      _dummyObj.scale.setScalar(1);
      _dummyObj.updateMatrix();
      pylonInstanced.setMatrixAt(i, _dummyObj.matrix);
    }
    pylonInstanced.instanceMatrix.needsUpdate = true;
    pylonInstanced.computeBoundingSphere();
    gimbalRing1.add(pylonInstanced);
    gimbalRing1.rotation.set(0.45, 0.2, 0);
    reactorGroup.add(gimbalRing1);

    // Gimbal Ring 2
    const gimbalRing2 = new THREE.Group();
    const ring2Torus = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.26, 0.06, torusRadSeg, torusTubSeg)),
      brushedTitaniumMat,
    );
    gimbalRing2.add(ring2Torus);
    const ring2Glow = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.26, 0.02, 8, torusTubSeg)),
      purpleEmissiveMat,
    );
    ring2Glow.position.z = 0.05;
    gimbalRing2.add(ring2Glow);
    gimbalRing2.rotation.set(-0.68, 0.52, 0.3);
    reactorGroup.add(gimbalRing2);

    // Gimbal Ring 3
    const gimbalRing3 = new THREE.Group();
    const ring3Torus = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.65, 0.042, 10, torusTubSeg)),
      matteCarbonMat,
    );
    gimbalRing3.add(ring3Torus);
    const ring3Glow = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.65, 0.014, 6, torusTubSeg)),
      cyanEmissiveMat,
    );
    gimbalRing3.add(ring3Glow);
    gimbalRing3.rotation.set(1.12, -0.35, 0.25);
    reactorGroup.add(gimbalRing3);

    // Helical Electric Energy Conduits
    const energyArcsGroup = new THREE.Group();
    const arcShaderMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPulse: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          uniform float uTime;
          uniform float uPulse;
          void main() {
            float flow = fract(vUv.x * 3.0 - uTime * 0.9);
            float band = smoothstep(0.0, 0.2, flow) * smoothstep(0.65, 0.2, flow);
            vec3 blue = vec3(0.0, 0.83, 1.0);
            vec3 purple = vec3(0.66, 0.33, 0.97);
            vec3 col = mix(purple, blue, sin(vUv.x * 6.2831 + uTime) * 0.5 + 0.5);
            float alpha = 0.18 + band * (0.82 + uPulse * 0.5);
            gl_FragColor = vec4(col * (1.2 + band * 1.4), alpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );

    const arcCount = isLowEnd ? 3 : 4;
    const arcTubeSteps = isLowEnd ? 32 : 44;
    for (let a = 0; a < arcCount; a++) {
      const pts: THREE.Vector3[] = [];
      const phase = (a / arcCount) * Math.PI * 2;
      for (let i = 0; i <= 28; i++) {
        const t = i / 28;
        const theta = phase + t * Math.PI * 2.4;
        const phi = (t - 0.5) * Math.PI * 0.82;
        const r = 1.56 + Math.sin(t * Math.PI) * 0.45;
        pts.push(
          new THREE.Vector3(
            r * Math.cos(phi) * Math.cos(theta),
            r * Math.sin(phi),
            r * Math.cos(phi) * Math.sin(theta),
          ),
        );
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, arcTubeSteps, 0.018, 6, false));
      const arcMesh = new THREE.Mesh(tubeGeo, arcShaderMat);
      energyArcsGroup.add(arcMesh);
    }
    reactorGroup.add(energyArcsGroup);

    // ---------------------------------------------------------
    // 4. Stylized Futuristic 3D Character Representing Diwaker
    // ---------------------------------------------------------
    const characterRig = new THREE.Group();
    characterRig.position.set(-2.05, -1.78, 1.45);
    characterRig.rotation.y = 0.56;
    scene.add(characterRig);

    const daisBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(1.02, 1.18, 0.16, 6)),
      brushedTitaniumMat,
    );
    daisBase.position.y = -0.08;
    daisBase.receiveShadow = useShadows;
    characterRig.add(daisBase);

    const daisInnerPad = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.86, 0.92, 0.04, 6)),
      matteCarbonMat,
    );
    daisInnerPad.position.y = 0.02;
    daisInnerPad.receiveShadow = useShadows;
    characterRig.add(daisInnerPad);

    const daisRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.95, 0.014, 6, 6)),
      cyanEmissiveMat,
    );
    daisRing.rotation.x = Math.PI / 2;
    daisRing.rotation.z = Math.PI / 6;
    daisRing.position.y = 0.03;
    characterRig.add(daisRing);

    const contactShadowCanvas = document.createElement('canvas');
    contactShadowCanvas.width = 64;
    contactShadowCanvas.height = 64;
    const csCtx = contactShadowCanvas.getContext('2d');
    if (csCtx) {
      const grad = csCtx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      csCtx.fillStyle = grad;
      csCtx.fillRect(0, 0, 64, 64);
    }
    const contactTex = new THREE.CanvasTexture(contactShadowCanvas);
    contactTex.colorSpace = THREE.SRGBColorSpace;
    const contactShadowMesh = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(1.4, 1.4)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: contactTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.7,
        }),
      ),
    );
    contactShadowMesh.rotation.x = -Math.PI / 2;
    contactShadowMesh.position.y = 0.045;
    characterRig.add(contactShadowMesh);

    const figureGroup = new THREE.Group();
    figureGroup.position.y = 0.04;
    characterRig.add(figureGroup);

    const limbSeg = isLowEnd ? 8 : 12;
    [-0.17, 0.17].forEach((xOffset) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(xOffset, 0, 0);

      const boot = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.15, 0.14, 0.27)),
        brushedTitaniumMat,
      );
      boot.position.set(0, 0.07, 0.03);
      boot.castShadow = useShadows;
      legGroup.add(boot);

      const shin = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.082, 0.068, 0.44, limbSeg)),
        matteCarbonMat,
      );
      shin.position.set(0, 0.35, 0);
      shin.castShadow = useShadows;
      legGroup.add(shin);

      const thigh = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.105, 0.084, 0.45, limbSeg)),
        brushedTitaniumMat,
      );
      thigh.position.set(0, 0.78, 0);
      thigh.castShadow = useShadows;
      legGroup.add(thigh);

      figureGroup.add(legGroup);
    });

    const pelvis = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.22, 0.19, 0.18, 8)),
      matteCarbonMat,
    );
    pelvis.position.y = 1.05;
    figureGroup.add(pelvis);

    const torsoShape = new THREE.Shape();
    torsoShape.moveTo(-0.2, 0);
    torsoShape.lineTo(0.2, 0);
    torsoShape.lineTo(0.3, 0.56);
    torsoShape.lineTo(0.16, 0.68);
    torsoShape.lineTo(-0.16, 0.68);
    torsoShape.lineTo(-0.3, 0.56);
    torsoShape.closePath();

    const torsoGeo = trackGeo(
      new THREE.ExtrudeGeometry(torsoShape, {
        depth: 0.24,
        bevelEnabled: true,
        bevelThickness: 0.035,
        bevelSize: 0.03,
        bevelSegments: isLowEnd ? 1 : 2,
      }),
    );
    torsoGeo.center();

    const torsoUpper = new THREE.Group();
    torsoUpper.position.y = 1.44;
    figureGroup.add(torsoUpper);

    const chestArmor = new THREE.Mesh(torsoGeo, brushedTitaniumMat);
    chestArmor.castShadow = useShadows;
    torsoUpper.add(chestArmor);

    const chestCoreRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.075, 0.015, 8, 18)),
      cyanEmissiveMat,
    );
    chestCoreRing.position.set(0, 0.08, 0.16);
    torsoUpper.add(chestCoreRing);

    const chestCoreGlow = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.055, 16)),
      purpleEmissiveMat,
    );
    chestCoreGlow.position.set(0, 0.08, 0.158);
    torsoUpper.add(chestCoreGlow);

    [-0.14, 0.14].forEach((xOffset, idx) => {
      const finShape = new THREE.Shape();
      finShape.moveTo(0, 0);
      finShape.lineTo(0.08, 0.42);
      finShape.lineTo(0.02, 0.48);
      finShape.lineTo(-0.04, 0.08);
      finShape.closePath();
      const finGeo = trackGeo(
        new THREE.ExtrudeGeometry(finShape, {
          depth: 0.02,
          bevelEnabled: !isLowEnd,
          bevelThickness: 0.008,
          bevelSize: 0.008,
          bevelSegments: 1,
        }),
      );
      const finMesh = new THREE.Mesh(finGeo, idx === 0 ? cyanEmissiveMat : purpleEmissiveMat);
      finMesh.position.set(xOffset, 0.05, -0.15);
      finMesh.rotation.y = Math.PI / 2;
      finMesh.rotation.x = idx === 0 ? -0.18 : 0.18;
      torsoUpper.add(finMesh);
    });

    [-1, 1].forEach((side) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * 0.36, 0.24, 0);

      const pauldron = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.14, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65)),
        brushedTitaniumMat,
      );
      pauldron.rotation.z = side * -0.35;
      pauldron.castShadow = useShadows;
      armGroup.add(pauldron);

      const upperArm = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.072, 0.062, 0.34, limbSeg)),
        matteCarbonMat,
      );
      upperArm.position.set(side * 0.03, -0.2, 0);
      upperArm.rotation.z = side * 0.12;
      armGroup.add(upperArm);

      const forearm = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.068, 0.052, 0.32, limbSeg)),
        brushedTitaniumMat,
      );
      forearm.position.set(side * 0.06, -0.46, side === 1 ? 0.12 : 0.02);
      forearm.rotation.x = side === 1 ? -0.78 : -0.15;
      armGroup.add(forearm);

      if (side === 1) {
        const holoRing = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(0.16, 0.009, 6, 20)),
          cyanEmissiveMat,
        );
        holoRing.position.set(0.08, -0.52, 0.34);
        holoRing.rotation.x = Math.PI / 2.4;
        armGroup.add(holoRing);
      }

      torsoUpper.add(armGroup);
    });

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.44, 0.02);
    torsoUpper.add(headGroup);

    const neck = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.075, 0.095, 0.12, 10)),
      matteCarbonMat,
    );
    neck.position.y = -0.02;
    headGroup.add(neck);

    const helmProfile = [
      new THREE.Vector2(0.0, -0.04),
      new THREE.Vector2(0.11, -0.02),
      new THREE.Vector2(0.145, 0.09),
      new THREE.Vector2(0.14, 0.21),
      new THREE.Vector2(0.09, 0.28),
      new THREE.Vector2(0.0, 0.3),
    ];
    const helmGeo = trackGeo(new THREE.LatheGeometry(helmProfile, isLowEnd ? 16 : 20));
    const helmMesh = new THREE.Mesh(helmGeo, brushedTitaniumMat);
    helmMesh.position.y = 0.02;
    helmMesh.castShadow = useShadows;
    headGroup.add(helmMesh);

    const visorGeo = trackGeo(
      new THREE.CylinderGeometry(0.148, 0.148, 0.042, isLowEnd ? 16 : 20, 1, true, -0.85, 1.7),
    );
    const visorMesh = new THREE.Mesh(visorGeo, cyanEmissiveMat);
    visorMesh.position.y = 0.155;
    headGroup.add(visorMesh);

    // ---------------------------------------------------------
    // 5. Lightweight Electromagnetic Particle Field & Floor Rings
    // ---------------------------------------------------------
    const particleCount = isLowEnd ? 75 : 170;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const pSeeds = new Float32Array(particleCount);
    const blueCol = new THREE.Color(0x00d4ff);
    const purpleCol = new THREE.Color(0xa855f7);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 8.0;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 6.0;
      pPositions[i * 3] = Math.cos(angle) * radius + 0.8;
      pPositions[i * 3 + 1] = y;
      pPositions[i * 3 + 2] = Math.sin(angle) * radius - 1.0;

      const c = Math.random() > 0.42 ? blueCol : purpleCol;
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
      pSeeds[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    particleGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeeds, 1));

    const particleMat = trackMat(
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: pixelRatio },
        },
        vertexShader: `
          attribute float aSeed;
          attribute vec3 color;
          varying vec3 vColor;
          varying float vAlpha;
          uniform float uTime;
          uniform float uPixelRatio;

          void main() {
            vColor = color;
            vec3 pos = position;
            float orbit = uTime * 0.14 + aSeed;
            pos.y += sin(uTime * 0.7 + aSeed * 3.0) * 0.28;
            pos.x += cos(orbit) * 0.14;
            pos.z += sin(orbit) * 0.14;
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = (24.0 * uPixelRatio) / max(1.0, -mvPosition.z);
            vAlpha = smoothstep(24.0, 4.0, -mvPosition.z) * (0.45 + 0.55 * sin(uTime * 1.6 + aSeed));
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - vec2(0.5));
            if (d > 0.5) discard;
            float glow = pow(1.0 - d * 2.0, 2.0);
            gl_FragColor = vec4(vColor * 1.3, glow * vAlpha);
          }
        `,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );

    const particlePoints = new THREE.Points(particleGeo, particleMat);
    scene.add(particlePoints);

    const floorGroup = new THREE.Group();
    floorGroup.position.y = -2.35;
    scene.add(floorGroup);

    [2.8, 4.6, 6.8, 9.5].forEach((r, idx) => {
      const fRing = new THREE.Mesh(
        trackGeo(new THREE.RingGeometry(r, r + 0.025, isLowEnd ? 40 : 64)),
        trackMat(
          new THREE.MeshBasicMaterial({
            color: idx % 2 === 0 ? 0x00d4ff : 0x9333ea,
            transparent: true,
            opacity: 0.22 - idx * 0.04,
            side: THREE.DoubleSide,
            depthWrite: false,
          }),
        ),
      );
      fRing.rotation.x = -Math.PI / 2;
      floorGroup.add(fRing);
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // ---------------------------------------------------------
    // 6. Pointer Parallax, Drag-Inspect & Core Overdrive Pulse
    // ---------------------------------------------------------
    let pointerX = 0;
    let pointerY = 0;
    let dragAzimuth = 0;
    let dragPolar = 0;
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let pointerDownTime = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (isDragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        lastDragX = e.clientX;
        lastDragY = e.clientY;
        dragAzimuth = THREE.MathUtils.clamp(dragAzimuth - dx * 0.0045, -0.55, 0.55);
        dragPolar = THREE.MathUtils.clamp(dragPolar + dy * 0.003, -0.25, 0.35);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      pointerDownTime = performance.now();
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      const elapsedTap = performance.now() - pointerDownTime;
      isDragging = false;
      if (elapsedTap < 220) {
        overdriveRef.current = 1.0;
        setPulseCount((c) => c + 1);
        onCorePulseRef.current?.();
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      setFallbackMode(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (composer) composer.setSize(w, h);
      if (bloomPass) bloomPass.resolution.set(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Pause when scrolled offscreen OR when app/tab goes into background
    const canRender = () => isVisible && isPageActive && !disposed;

    const clock = new THREE.Clock();

    const syncPauseState = () => {
      if (canRender()) {
        clock.getDelta(); // reset delta spike after pause
        scheduleNext();
      } else {
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
      }
    };

    const onVisibilityChange = () => {
      isPageActive = !document.hidden;
      syncPauseState();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        syncPauseState();
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    // ---------------------------------------------------------
    // 7. Optimized Render Loop (Capped Frame Pacing on Mobile)
    // ---------------------------------------------------------
    const minFrameMs = isSoftwareGl ? 80 : isLowEnd ? 26 : 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (!canRender()) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function scheduleNext() {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      if (!canRender()) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    function tick(now?: number) {
      if (!canRender()) return;

      const timestamp = now ?? performance.now();
      if (minFrameMs > 0 && timestamp - lastRenderTimestamp < minFrameMs) {
        frameId = requestAnimationFrame(tick);
        return;
      }
      lastRenderTimestamp = timestamp;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      overdriveRef.current = THREE.MathUtils.damp(overdriveRef.current, 0, 3.2, delta);
      const pulse = overdriveRef.current;

      plasmaShaderMat.uniforms.uTime.value = elapsed;
      plasmaShaderMat.uniforms.uPulse.value = pulse;
      arcShaderMat.uniforms.uTime.value = elapsed;
      arcShaderMat.uniforms.uPulse.value = pulse;
      particleMat.uniforms.uTime.value = elapsed;

      const spinSpeed = 1 + pulse * 2.5;
      reactorGroup.position.y = 0.45 + Math.sin(elapsed * 1.1) * 0.12;
      harmonicCage.rotation.y += delta * 0.35 * spinSpeed;
      harmonicCage.rotation.x += delta * 0.18 * spinSpeed;
      gimbalRing1.rotation.z += delta * 0.45 * spinSpeed;
      gimbalRing2.rotation.y -= delta * 0.58 * spinSpeed;
      gimbalRing3.rotation.x += delta * 0.25 * spinSpeed;
      energyArcsGroup.rotation.y += delta * 0.28 * spinSpeed;

      corePointLight.intensity = 6.2 + Math.sin(elapsed * 2.6) * 0.8 + pulse * 5.0;
      purpleCoreLight.intensity = 4.2 + Math.cos(elapsed * 2.1) * 0.6 + pulse * 3.5;

      characterRig.position.y = -1.78 + Math.sin(elapsed * 1.4) * 0.045;
      torsoUpper.rotation.x = Math.sin(elapsed * 1.6) * 0.02;
      headGroup.rotation.y = THREE.MathUtils.damp(
        headGroup.rotation.y,
        -0.18 + pointerX * 0.25,
        4.0,
        delta,
      );

      if (!isDragging) {
        dragAzimuth = THREE.MathUtils.damp(dragAzimuth, 0, 2.2, delta);
        dragPolar = THREE.MathUtils.damp(dragPolar, 0, 2.2, delta);
      }

      const currentBaseZ = (container?.clientWidth || window.innerWidth) < 768 ? 10.6 : 8.6;
      const targetX = pointerX * 0.55 + Math.sin(dragAzimuth) * currentBaseZ;
      const targetY = 0.65 - pointerY * 0.32 + dragPolar * 3.2;
      const targetZ = Math.cos(dragAzimuth) * currentBaseZ;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3.8, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3.8, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3.8, delta);

      _camTarget.set(0.15 + pointerX * 0.12, 0.12 - pointerY * 0.08, 0);
      _currentLookAt.lerp(_camTarget, 1 - Math.exp(-4.5 * delta));
      camera.lookAt(_currentLookAt);

      if (composer && useBloom) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }

      scheduleNext();
    }

    // Immediate first paint + start render loop
    renderer.render(scene, camera);
    scheduleNext();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      contactTex.dispose();
      envTarget?.dispose();
      composer?.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (fallbackMode) {
    return <ReactorFallbackSvg pulseCount={pulseCount} />;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Energy Reactor and stylized figure representing Diwaker"
      role="img"
    />
  );
};
