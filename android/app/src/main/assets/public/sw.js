/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-7e5eb42b'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "656564d5ad9e235d6f22edf1f1890c33"
  }, {
    "url": "pwa-512x512.png",
    "revision": "76a9a581bf192bbd79e4e5050ad9cfc1"
  }, {
    "url": "pwa-192x192.png",
    "revision": "0115b4af94dbde216ec8e09f492fc3e9"
  }, {
    "url": "index.html",
    "revision": "382dba38062be991c0e77c25d247a463"
  }, {
    "url": "icon.svg",
    "revision": "39f35784cf1df203bdafea4c3d4dd243"
  }, {
    "url": "diwaker-photo.jpg",
    "revision": "c5beb08801a50d10d536d8d150bf3431"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "ddfd0d3465bed96e69ad8ac08ff4d4a9"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/web-Dn0Rh7T1.js",
    "revision": null
  }, {
    "url": "assets/web-D8r8gkVH.js",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-vietnamese-700-normal-CV6qDkkj.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-vietnamese-700-normal-BCh_uG_5.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-vietnamese-600-normal-Y4VTTRme.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-vietnamese-600-normal-5YsyKbU1.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-vietnamese-500-normal-DiU8zqi-.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-vietnamese-500-normal-CvE5C8T-.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-vietnamese-400-normal-Cg2kxhWu.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-vietnamese-400-normal-B8TCSmUq.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-ext-700-normal-BajbvANd.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-ext-700-normal-8-d-IyIQ.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-ext-600-normal-DQgPU_Cg.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-ext-600-normal-B0WRRYJ1.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-ext-500-normal-CqEEAICU.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-ext-500-normal-9VZagAe1.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-ext-400-normal-D127hM_v.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-ext-400-normal-2ppkqaOR.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-700-normal-DqEcQeE5.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-700-normal-CfpNZvy6.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-600-normal-DLTa1BUW.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-600-normal-BR_Ojra4.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-500-normal-DYtqi0QS.woff",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-500-normal-Bf-nb4oT.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-400-normal-Dhut76fR.woff2",
    "revision": null
  }, {
    "url": "assets/plus-jakarta-sans-latin-400-normal-BDKaGhyp.woff",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-ext-800-normal-T45cF6jC.woff",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-ext-800-normal-BAseU-U5.woff2",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-ext-700-normal-CPlnVieJ.woff",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-ext-700-normal-BSlCClLu.woff2",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-ext-600-normal-DywhiVWf.woff",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-ext-600-normal-B2S5WIA4.woff2",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-ext-500-normal-i_PHuczN.woff2",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-ext-500-normal-BUvOBSxU.woff",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-800-normal-C_tm0Sz6.woff2",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-800-normal-7VoEFedH.woff",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-700-normal-l0hKEjh4.woff2",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-700-normal-b_KP-pae.woff",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-600-normal-DW9ldEDP.woff2",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-600-normal-DNQhW0y0.woff",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-500-normal-tnlOn7Ka.woff2",
    "revision": null
  }, {
    "url": "assets/oxanium-latin-500-normal-BsTRBkab.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-vietnamese-600-normal-OWROknRo.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-vietnamese-500-normal-DNRqzVM1.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-vietnamese-400-normal-CqNFfHCs.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-ext-600-normal-DObL3zCW.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-ext-600-normal-BfB_LPfz.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-ext-500-normal-ckzbgY84.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-ext-500-normal-Cut-4mMH.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-ext-400-normal-fXTG6kC5.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-ext-400-normal-Bc8Ftmh3.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-600-normal-C8RAYTDA.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-600-normal-BfsvjouI.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-500-normal-CJOVTJB7.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-latin-400-normal-6-qcROiO.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-greek-600-normal-mc2nkWzM.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-greek-600-normal-H7WoG9Et.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-greek-500-normal-JpySY46c.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-greek-500-normal-D7SFKleX.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-greek-400-normal-C190GLew.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-greek-400-normal-B9oWc5Lo.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-cyrillic-600-normal-EVf6-Yzo.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-cyrillic-600-normal-8K4wrrwR.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-cyrillic-500-normal-DmUKJPL_.woff2",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-cyrillic-500-normal-DJqRU3vO.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-cyrillic-400-normal-ugxPyKxw.woff",
    "revision": null
  }, {
    "url": "assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2",
    "revision": null
  }, {
    "url": "assets/index-CXaWbmLT.css",
    "revision": null
  }, {
    "url": "assets/index-CXVx0rhu.js",
    "revision": null
  }, {
    "url": "assets/HeroReactorCanvas-isVzb_hz.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "ddfd0d3465bed96e69ad8ac08ff4d4a9"
  }, {
    "url": "icon.svg",
    "revision": "39f35784cf1df203bdafea4c3d4dd243"
  }, {
    "url": "pwa-192x192.png",
    "revision": "0115b4af94dbde216ec8e09f492fc3e9"
  }, {
    "url": "pwa-512x512.png",
    "revision": "76a9a581bf192bbd79e4e5050ad9cfc1"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "656564d5ad9e235d6f22edf1f1890c33"
  }, {
    "url": "manifest.webmanifest",
    "revision": "60fee95bc3083a4bb30c49cd628dc511"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/api\//]
  }));

}));
