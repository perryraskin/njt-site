import Image from "next/image";
import { type Screenshot } from "../../types/screenshots";

interface ScreenshotGridProps {
  screenshots: Screenshot[];
  onPreviewOpen: (index: number) => void;
}

export function ScreenshotGrid({
  screenshots,
  onPreviewOpen,
}: ScreenshotGridProps) {
  return (
    <div className="hidden lg:grid lg:grid-cols-5 gap-5">
      {screenshots.map((screenshot, index) => (
        <button
          key={screenshot.src}
          onClick={() => onPreviewOpen(index)}
          aria-label={`Enlarge ${screenshot.title}`}
          className="cursor-pointer transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl"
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
      ))}
    </div>
  );
}
