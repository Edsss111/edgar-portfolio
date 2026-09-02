import React, { useState } from 'react';
import { Camera, X, ArrowRight } from 'lucide-react';

interface PhotoNoticeProps {
  /** True when the profile is still using the generated placeholder image */
  usingPlaceholder: boolean;
  onOpenCustomizer: () => void;
}

/**
 * A dismissible prompt shown only to the portfolio owner while the generated
 * placeholder headshot is still in place. Once a real photo is uploaded the
 * banner disappears automatically.
 */
export const PhotoNotice: React.FC<PhotoNoticeProps> = ({
  usingPlaceholder,
  onOpenCustomizer,
}) => {
  const [dismissed, setDismissed] = useState(false);

  if (!usingPlaceholder || dismissed) return null;

  return (
    <div className="relative z-50 bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 text-white print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center">
        <Camera className="w-4 h-4 shrink-0" />
        <span className="text-xs sm:text-[13px] font-semibold">
          This is a stand-in headshot — upload your real photo to use it everywhere on the site.
        </span>

        <button
          onClick={onOpenCustomizer}
          className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold bg-white/20 hover:bg-white/30 border border-white/30 px-3 py-1 rounded-full transition-colors cursor-pointer"
        >
          <span>Upload my photo</span>
          <ArrowRight className="w-3 h-3" />
        </button>

        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
