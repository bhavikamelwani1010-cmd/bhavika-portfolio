import { useEffect, useState } from 'react';
import { X, Copy, Check, Hash, Sparkles } from 'lucide-react';

export function CreativeModal({ item, onClose }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (!item) return null;

  const copyCaption = async () => {
    const text = `${item.caption}\n\n${item.hashtags || ''}`.trim();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="absolute inset-0 bg-[#302019]/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border border-[#DCCBB8] bg-[#F5EFE6] shadow-2xl md:grid-cols-12 md:overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center border border-[#DCCBB8] bg-[#F5EFE6]/95 text-[#302019] transition-colors hover:bg-[#302019] hover:text-[#F5EFE6]"
          aria-label="Close preview"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Rendered Graphic */}
        <div className="flex items-center justify-center bg-[#EDE3D5] p-6 md:col-span-6 md:p-10">
          <div className={`w-full ${item.aspectClass === 'story' ? 'max-w-[270px]' : 'max-w-[360px]'} shadow-[0_24px_55px_-25px_rgba(48,32,25,0.4)]`}>
            {item.render()}
          </div>
        </div>

        {/* Right Strategy & Caption Notes */}
        <div className="flex flex-col justify-between bg-[#FFFFFF] p-7 md:col-span-6 md:overflow-y-auto md:p-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#B98558]">
              <span>{item.brand}</span>
              <span className="text-[#DCCBB8]">•</span>
              <span>{item.format}</span>
            </div>

            <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#302019] md:text-4xl">
              {item.title}
            </h3>

            <p className="mt-2 inline-block border border-[#DCCBB8] bg-[#F5EFE6] px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-[#4A362C]">
              Fictional Brand — Concept Creative
            </p>

            {/* Caption Block */}
            <div className="mt-7 border-t border-[#DCCBB8] pt-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#4A362C]">
                  Sample Caption
                </span>
                <button
                  type="button"
                  onClick={copyCaption}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B98558] transition-colors hover:text-[#302019]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm leading-[1.75] text-[#302019]">
                {item.caption}
              </p>
              {item.hashtags && (
                <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-[#B98558]">
                  <Hash className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{item.hashtags}</span>
                </p>
              )}
            </div>

            {/* Creative Rationale */}
            {item.rationale && (
              <div className="mt-6 border-t border-[#DCCBB8]/70 pt-5">
                <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#4A362C]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B98558]" />
                  Creative Direction Note
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A362C]">
                  {item.rationale}
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 border-t border-[#DCCBB8] pt-4 text-[10px] uppercase tracking-[0.2em] text-[#4A362C]/70">
            Designed by Bhavika Creative Studio · Concept Showcase
          </div>
        </div>
      </div>
    </div>
  );
}
