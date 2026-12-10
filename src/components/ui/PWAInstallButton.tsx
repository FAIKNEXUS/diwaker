import React, { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'hero' | 'footer';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'hero' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowIOSGuide(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  if (isInstalled) return null;
  if (!isInstallable && !isIOS) return null;

  const handleClick = () => {
    if (isInstallable) {
      void install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'hero'
            ? 'inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-100 bg-[#0a0d17]/90 border border-white/20 hover:border-[#00d4ff] hover:text-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0'
            : 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-[#0a0d17] border border-white/15 hover:border-[#00d4ff] hover:text-white rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0'
        }
      >
        {isIOS && !isInstallable ? (
          <Share className={variant === 'hero' ? 'w-4 h-4 text-[#00d4ff]' : 'w-3.5 h-3.5 text-[#00d4ff]'} />
        ) : (
          <Download className={variant === 'hero' ? 'w-4 h-4 text-[#00d4ff]' : 'w-3.5 h-3.5 text-[#00d4ff]'} />
        )}
        <span>{isIOS && !isInstallable ? 'Install on iOS' : 'Install Offline App'}</span>
      </button>

      {showIOSGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Install DIWAKER on iOS"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl bg-[#0a0d17] border border-white/15 p-6 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              aria-label="Close installation guide"
              className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#030306] border border-white/15 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-display text-lg font-bold text-white pr-8">
              Install DIWAKER Offline
            </h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              Tap the <span className="text-[#00d4ff] font-semibold">Share</span> button in Safari, then choose{' '}
              <span className="text-white font-semibold">Add to Home Screen</span> for full offline access.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
