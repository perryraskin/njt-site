import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { type PreviewProps } from "../../types/screenshots";

export function ScreenshotPreview({
  screenshots,
  isOpen,
  currentIndex,
  onClose,
  onNavigate,
}: PreviewProps) {
  const touchStart = useRef<number | null>(null);
  if (!isOpen) return null;

  const screenshot = screenshots[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#11161C] flex flex-col items-center justify-center"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const distance = touchStart.current - e.changedTouches[0].clientX;
        touchStart.current = null;
        if (Math.abs(distance) > 50) onNavigate(distance > 0 ? 1 : -1);
      }}
    >
      <button
        className="absolute top-2 right-2 text-white rounded-full p-2"
        onClick={onClose}
        aria-label="Close preview"
      >
        <X className="h-6 w-6" />
      </button>

      <Image
        src={screenshot.src}
        title={screenshot.title}
        alt={screenshot.alt}
        width={1000}
        height={1250}
        unoptimized
        loading="eager"
        className="aspect-4/5 h-auto w-[min(1000px,calc(100vw-1rem),calc(80dvh-6.4rem))] landscape:w-[min(1000px,calc(80dvh-1.6rem))] object-contain"
        onClick={(e) => e.stopPropagation()}
      />

      <div
        className="absolute bottom-2 flex items-center gap-3 text-white landscape:contents"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="rounded-full p-2 hover:bg-white/20 landscape:absolute landscape:left-2 landscape:top-1/2 landscape:-translate-y-1/2"
          onClick={() => onNavigate(-1)}
          aria-label="Previous image"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
        <div className="flex items-center gap-2 landscape:hidden">
          {screenshots.map(({ title }, index) => (
            <button
              key={title}
              onClick={() => onNavigate(index - currentIndex)}
              className={`h-2 rounded-full transition-all ${
                currentIndex === index ? "w-6 bg-white" : "w-2 bg-gray-400"
              }`}
              aria-current={currentIndex === index}
              aria-label={`Preview ${title}`}
            />
          ))}
        </div>
        <button
          className="rounded-full p-2 hover:bg-white/20 landscape:absolute landscape:right-2 landscape:top-1/2 landscape:-translate-y-1/2"
          onClick={() => onNavigate(1)}
          aria-label="Next image"
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      </div>
    </div>
  );
}
