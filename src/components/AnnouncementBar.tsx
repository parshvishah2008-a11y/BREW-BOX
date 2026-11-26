import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-[#191919] text-[#FAF5E8] border-b border-[#2A2A2A] text-xs py-2 px-4 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex-1 flex items-center justify-center gap-2 text-center">
          <span className="text-[#A3E635] font-semibold tracking-wider uppercase text-[10px] hidden sm:inline-block">
            Special Edition
          </span>
          <span className="text-[#FAF5E8]/60 hidden sm:inline" aria-hidden="true">·</span>
          <span className="font-medium text-[11px] sm:text-xs">
            Complimentary single-origin drip bag on orders over ₹999. Free roastery delivery in BLR, BOM & DEL.
          </span>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          aria-label="Dismiss announcement"
          className="text-[#FAF5E8]/60 hover:text-[#FAF5E8] p-1 transition-colors shrink-0 ml-2"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
