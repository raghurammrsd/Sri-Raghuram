import React from 'react';
import { Sparkles } from 'lucide-react';

interface ToastProps {
  message: string;
  submessage?: string;
  visible: boolean;
}

export const Toast: React.FC<ToastProps> = ({ message, submessage, visible }) => {
  if (!visible) return null;

  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center gap-3 bg-[#14161b]/95 border border-[#D7E2EA]/30 text-[#D7E2EA] px-5 py-4 rounded-2xl shadow-2xl shadow-black/80 backdrop-blur-xl transition-all">
      <div className="w-9 h-9 rounded-xl bg-[#B600A8]/20 border border-[#D7E2EA]/25 flex items-center justify-center text-[#D7E2EA] shrink-0">
        <Sparkles className="w-4 h-4" />
      </div>
      <div>
        <p className="font-mono text-xs font-semibold text-[#D7E2EA] tracking-wide">{message}</p>
        {submessage && (
          <p className="font-mono text-[10px] text-[#D7E2EA]/70 mt-0.5">{submessage}</p>
        )}
      </div>
    </div>
  );
};
