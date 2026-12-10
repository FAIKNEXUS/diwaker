import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0a0d17]/95 border border-[#00d4ff]/40 text-xs font-medium text-slate-200 shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-[#00d4ff] shrink-0" />
      <span>Offline Mode · Local Cache Active</span>
    </div>
  );
};
