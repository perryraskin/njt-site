import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type Screenshot } from "../../types/screenshots";

interface ScreenshotCarouselProps {
  screenshots: Screenshot[];
  currentSlide: number;
  onSlideChange: (index: number) => void;
  onPreviewOpen: (index: number) => void;
}

export function ScreenshotCarousel({
  screenshots,
  currentSlide,
  onSlideChange,
  onPreviewOpen,
}: ScreenshotCarouselProps) {
  const count = screenshots.length;

  return (
    <div className="lg:hidden mx-auto max-w-md">
      <div className="overflow-hidden mx-auto max-w-[calc(80svh-3rem)]">
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {screenshots.map((screenshot, index) => (
            <div key={screenshot.src} className="w-full shrink-0 p-2">
              <button
                onClick={() => onPreviewOpen(index)}
                aria-label={`Enlarge ${screenshot.title}`}
                tabIndex={index === currentSlide ? 0 : -1}
                className="block w-full cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl"
              >
                <Image
                  src={screenshot.src}
                  title={screenshot.title}
                  alt={screenshot.alt}
                  width={1000}
                  height={1250}
                  unoptimized
                  className="aspect-4/5 w-full h-auto object-contain rounded-xl shadow-md"
                />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 mt-3">
        <button
          onClick={() => onSlideChange((currentSlide + count - 1) % count)}
          className="bg-white rounded-full p-2 shadow-md"
          aria-label="Previous screenshot"
        >
          <ChevronLeft className="h-6 w-6 text-gray-700" />
        </button>
        <div className="flex items-center gap-2">
          {screenshots.map(({ title }, index) => (
            <button
              key={title}
              onClick={() => onSlideChange(index)}
              className={`h-2 rounded-full transition-all ${
                currentSlide === index ? "w-6 bg-gray-700" : "w-2 bg-gray-300"
              }`}
              aria-current={currentSlide === index}
              aria-label={`Show ${title}`}
            />
          ))}
        </div>
        <button
          onClick={() => onSlideChange((currentSlide + 1) % count)}
          className="bg-white rounded-full p-2 shadow-md"
          aria-label="Next screenshot"
        >
          <ChevronRight className="h-6 w-6 text-gray-700" />
        </button>
      </div>
    </div>
  );
}
