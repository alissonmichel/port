import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { assetUrl, GalleryItem, Language, UI_COPY } from "@/data/portfolioData";

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  language: Language;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  language,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        onChangeIndex((currentIndex - 1 + items.length) % items.length);
      } else if (e.key === "ArrowRight" && items.length > 1) {
        onChangeIndex((currentIndex + 1) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || currentIndex === null) return null;

  const item = items[currentIndex];
  const counterLabel = `${String(currentIndex + 1).padStart(2, "0")} / ${String(
    items.length
  ).padStart(2, "0")}`;

  const goPrev = () => onChangeIndex((currentIndex - 1 + items.length) % items.length);
  const goNext = () => onChangeIndex((currentIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title[language]}
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || items.length <= 1) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const delta = endX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(delta) > 48) {
          if (delta > 0) goPrev();
          else goNext();
        }
      }}
      className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6 panel-enter"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center justify-between gap-3 max-w-7xl w-full mx-auto"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-pixel text-[11px] px-3 py-1 rounded-full bg-white/10 text-white border border-white/15 tabular-nums shrink-0">
            {counterLabel}
          </span>
          <span className="font-pixel text-[10px] text-white/75 truncate hidden sm:inline">
            {item.tag[language]}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 font-pixel text-[10px] min-h-[40px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors touch-manipulation"
        >
          <span>{UI_COPY.caseView.closeEsc[language]}</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Artwork Frame */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex-1 flex items-center justify-center my-3 sm:my-4 max-w-6xl w-full mx-auto min-h-0"
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors mr-4 shrink-0"
            aria-label={language === "pt" ? "Anterior" : "Previous"}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        )}

        <div className="rounded-2xl border border-white/15 bg-[#0A0D12] p-2 sm:p-3 max-h-[64vh] sm:max-h-[72vh] flex items-center justify-center overflow-hidden shadow-2xl">
          <img
            src={assetUrl(item.image)}
            alt={item.title[language]}
            className="max-w-full max-h-[60vh] sm:max-h-[68vh] object-contain rounded-lg"
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors ml-4 shrink-0"
            aria-label={language === "pt" ? "Próximo" : "Next"}
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Caption & Mobile Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="text-center max-w-2xl mx-auto space-y-2 w-full"
      >
        <div className="space-y-1 px-2">
          <h3 className="font-display font-bold text-sm sm:text-lg text-white">
            {item.title[language]}
          </h3>
          <p className="text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-3 sm:line-clamp-none">
            {item.description[language]}
          </p>
        </div>

        {items.length > 1 && (
          <div className="flex sm:hidden items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center justify-center gap-1.5 font-pixel text-[10px] min-h-[40px] px-4 rounded-full bg-white/10 active:bg-white/25 text-white border border-white/15 touch-manipulation"
              aria-label={language === "pt" ? "Anterior" : "Previous"}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{language === "pt" ? "ANT" : "PREV"}</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center justify-center gap-1.5 font-pixel text-[10px] min-h-[40px] px-4 rounded-full bg-white/10 active:bg-white/25 text-white border border-white/15 touch-manipulation"
              aria-label={language === "pt" ? "Próximo" : "Next"}
            >
              <span>{language === "pt" ? "PRÓX" : "NEXT"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
