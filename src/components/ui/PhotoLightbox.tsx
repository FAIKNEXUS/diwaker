import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

interface PhotoLightboxProps {
  open: boolean;
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  open,
  src,
  alt,
  caption,
  onClose,
}) => {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0, originX: 0, originY: 0, moved: false });
  const pinchStartRef = useRef<{ dist: number; scale: number } | null>(null);
  const backdropMouseDownRef = useRef(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Reset zoom/pan whenever opened
  useEffect(() => {
    if (open) {
      setScale(1);
      setOffset({ x: 0, y: 0 });
    }
  }, [open]);

  // Prevent background scrolling & listen for Escape / +/- / wheel zoom
  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        setScale((s) => Math.min(MAX_SCALE, +(s + 0.4).toFixed(2)));
      } else if (e.key === '-') {
        setScale((s) => {
          const next = Math.max(MIN_SCALE, +(s - 0.4).toFixed(2));
          if (next === 1) setOffset({ x: 0, y: 0 });
          return next;
        });
      }
    };

    const stageEl = stageRef.current;
    const handleNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setScale((prev) => {
        const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, +(prev + delta).toFixed(2)));
        if (next === 1) setOffset({ x: 0, y: 0 });
        return next;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    stageEl?.addEventListener('wheel', handleNativeWheel, { passive: false });
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      stageEl?.removeEventListener('wheel', handleNativeWheel);
    };
  }, [open, onClose]);

  if (!open) return null;

  const clampScale = (value: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));

  const handleZoomIn = () => {
    setScale((s) => clampScale(+(s + 0.5).toFixed(2)));
  };

  const handleZoomOut = () => {
    setScale((s) => {
      const next = clampScale(+(s - 0.5).toFixed(2));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handleReset = () => {
    setScale(1);
    setOffset({ x: 0, y: 0 });
  };

  // Mouse drag panning when zoomed in
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: offset.x,
      originY: offset.y,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || scale <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragStartRef.current.moved = true;
    }
    setOffset({
      x: dragStartRef.current.originX + dx,
      y: dragStartRef.current.originY + dy,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch pinch-to-zoom and single-finger pan
  const getTouchDistance = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      pinchStartRef.current = {
        dist: getTouchDistance(e.touches),
        scale,
      };
      setIsDragging(false);
    } else if (e.touches.length === 1 && scale > 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        originX: offset.x,
        originY: offset.y,
        moved: false,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchStartRef.current) {
      e.preventDefault();
      const currentDist = getTouchDistance(e.touches);
      const ratio = currentDist / Math.max(1, pinchStartRef.current.dist);
      const next = clampScale(+(pinchStartRef.current.scale * ratio).toFixed(2));
      setScale(next);
      if (next === 1) setOffset({ x: 0, y: 0 });
    } else if (e.touches.length === 1 && isDragging && scale > 1) {
      e.preventDefault();
      const dx = e.touches[0].clientX - dragStartRef.current.x;
      const dy = e.touches[0].clientY - dragStartRef.current.y;
      dragStartRef.current.moved = true;
      setOffset({
        x: dragStartRef.current.originX + dx,
        y: dragStartRef.current.originY + dy,
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchStartRef.current = null;
    }
    if (e.touches.length === 0) {
      setIsDragging(false);
    }
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (scale > 1) {
      handleReset();
    } else {
      setScale(2);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-size photograph viewer"
      className="fixed inset-0 z-50 bg-[#030306]/95 flex flex-col select-none"
      onMouseDown={(e) => {
        backdropMouseDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && backdropMouseDownRef.current) {
          onClose();
        }
      }}
    >
      {/* Top Control Bar */}
      <div
        className="relative z-20 flex items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-gradient-to-b from-black/80 to-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          {caption && (
            <p className="text-sm font-medium text-white truncate">{caption}</p>
          )}
          <p className="text-xs font-mono text-slate-400 tabular-nums">
            {Math.round(scale * 100)}% · Scroll or pinch to zoom · Drag when zoomed
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={scale <= MIN_SCALE}
            aria-label="Zoom out"
            className="w-11 h-11 rounded-lg bg-[#0d111d] border border-white/15 text-slate-200 hover:text-white hover:border-[#00d4ff] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={scale >= MAX_SCALE}
            aria-label="Zoom in"
            className="w-11 h-11 rounded-lg bg-[#0d111d] border border-white/15 text-slate-200 hover:text-white hover:border-[#00d4ff] disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          {scale > 1 && (
            <button
              type="button"
              onClick={handleReset}
              aria-label="Reset zoom"
              className="w-11 h-11 rounded-lg bg-[#0d111d] border border-white/15 text-slate-200 hover:text-white hover:border-[#00d4ff] flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="w-11 h-11 rounded-lg bg-[#00d4ff] text-[#030306] hover:bg-[#5ce1ff] flex items-center justify-center transition-colors cursor-pointer ml-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Viewport Stage */}
      <div
        ref={stageRef}
        className={`relative flex-1 flex items-center justify-center overflow-hidden p-4 sm:p-8 touch-none ${
          scale > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget && scale <= 1) {
            backdropMouseDownRef.current = true;
          } else {
            backdropMouseDownRef.current = false;
            handleMouseDown(e);
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={(e) => {
          if (e.target === e.currentTarget && backdropMouseDownRef.current && scale <= 1) {
            onClose();
          }
        }}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          onDoubleClick={handleDoubleClick}
          onClick={(e) => {
            e.stopPropagation();
            if (!dragStartRef.current.moved && scale === 1) {
              setScale(2);
            }
            dragStartRef.current.moved = false;
          }}
          style={{
            transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
            transition: isDragging ? 'none' : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg shadow-2xl"
        />
      </div>
    </div>
  );
};
