import { CheckCircle2, Info, Sparkles } from 'lucide-react';
import { ToastNotice } from '../types';

interface DynamicToastProps {
  toast: ToastNotice | null;
}

export function DynamicToast({ toast }: DynamicToastProps) {
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      role="status"
      aria-live="polite"
      className="fixed top-3 left-1/2 z-[100] -translate-x-1/2 animate-toast-in pointer-events-none"
    >
      <div className="flex items-center gap-2.5 rounded-full bg-[#1C1C1E] dark:bg-[#F5F5F7] text-white dark:text-[#1C1C1E] px-4 py-2.5 shadow-2xl border border-white/10 dark:border-black/10 min-w-[230px] max-w-[90vw]">
        {toast.tone === 'warning' ? (
          <Info className="w-4 h-4 text-[#FF9F0A] shrink-0" />
        ) : toast.tone === 'info' ? (
          <Sparkles className="w-4 h-4 text-[#34C759] shrink-0" />
        ) : (
          <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0" />
        )}
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-tight truncate">{toast.title}</p>
          {toast.subtitle && (
            <p className="text-[11px] opacity-75 truncate">{toast.subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
