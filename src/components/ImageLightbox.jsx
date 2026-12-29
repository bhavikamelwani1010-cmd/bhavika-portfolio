import { useEffect, useState } from 'react';
import { X, Copy, Check, Info, Sparkles } from 'lucide-react';

export function ImageLightbox({ item, onClose }) {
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
    try {
      await navigator.clipboard.writeText(item.caption || item.description || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="absolute inset-0 bg-[#1C1210]/85 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto border-4 border-[#1C1210] bg-[#FBF7EE] zine-shadow-yellow md:grid-cols-12 md:overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center border-2 border-[#1C1210] bg-[#F7E072] text-[#1C1210] hover:bg-[#9E1B32] hover:text-[#FBF7EE] transition-colors"
          aria-label="Close lightbox"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Visual Display */}
        <div className="flex items-center justify-center bg-[#1C1210] p-5 md:col-span-7 md:p-8">
          {item.kind === 'photo' ? (
            <img
              src={item.image}
              alt={item.title}
              className="max-h-[75vh] w-auto max-w-full border-2 border-[#FBF7EE]/25 object-contain"
            />
          ) : (
            <div className={`w-full ${item.aspect === 'story' ? 'max-w-[290px]' : 'max-w-[390px]'}`}>
              {item.render()}
            </div>
          )}
        </div>

        {/* Right Details */}
        <div className="flex flex-col justify-between bg-[#FBF7EE] p-6 text-[#1C1210] md:col-span-5 md:overflow-y-auto md:p-8">
          <div>
            <span
              className="inline-block border-2 border-[#1C1210] px-3 py-1 text-[9.5px] font-extrabold uppercase tracking-[0.18em]"
              style={{
                backgroundColor: item.accentBg || '#F7E072',
                color: item.accentText || '#1C1210',
              }}
            >
              {item.badge}
            </span>

            <h3 className="mt-4 font-serif text-3xl italic leading-tight text-[#1C1210] md:text-4xl">
              {item.title}
            </h3>

            {item.subtitle && (
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9E1B32]">
                {item.subtitle}
              </p>
            )}

            <p className="mt-5 text-sm leading-[1.75] text-[#1C1210]/85">
              {item.description}
            </p>

            {item.caption && (
              <div className="mt-6 border-2 border-[#1C1210] bg-[#FFFFFF] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#1E4BFF]">
                    Sample Caption
                  </span>
                  <button
                    type="button"
                    onClick={copyCaption}
                    className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#9E1B32] hover:text-[#1C1210]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-[#1C1210]">
                  {item.caption}
                </p>
              </div>
            )}

            {item.roleNote && (
              <div className="mt-5 flex items-start gap-2 border-t-2 border-[#1C1210]/15 pt-4 text-xs font-semibold text-[#1C1210]">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9E1B32]" />
                <span>{item.roleNote}</span>
              </div>
            )}

            {item.honestyNote && (
              <div className="mt-3 flex items-start gap-2 bg-[#F4ECDC] border border-[#1C1210]/30 p-3 text-[11px] leading-relaxed text-[#1C1210]/80">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E4BFF]" />
                <span>{item.honestyNote}</span>
              </div>
            )}
          </div>

          <p className="mt-6 border-t-2 border-[#1C1210]/15 pt-3 font-hand text-xl text-[#9E1B32]">
            Bhavika Melwani — Creative Portfolio
          </p>
        </div>
      </div>
    </div>
  );
}
