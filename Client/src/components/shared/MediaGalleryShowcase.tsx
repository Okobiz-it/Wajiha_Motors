"use client";

import Image from "next/image";
import { ReactNode, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { extractYouTubeId, getYouTubeEmbedUrl, getYouTubeThumbUrl } from "@/lib/youtube";

interface MediaGalleryShowcaseProps {
  images: string[];
  youtubeVideos?: string[];
  galleryOrder?: string[];
  title: string;
  topLeftBadge?: ReactNode;
}

type MediaSlide =
  | { type: "image"; src: string }
  | { type: "youtube"; id: string; url: string };

export function MediaGalleryShowcase({
  images,
  youtubeVideos = [],
  galleryOrder = [],
  title,
  topLeftBadge,
}: MediaGalleryShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const slides: MediaSlide[] = useMemo(() => {
    const imageSet = new Set(images);
    const videoSet = new Set(youtubeVideos);
    const seen = new Set<string>();
    const result: MediaSlide[] = [];

    const pushEntry = (url: string) => {
      if (seen.has(url)) return;
      if (imageSet.has(url)) {
        seen.add(url);
        result.push({ type: "image", src: url });
      } else if (videoSet.has(url)) {
        const id = extractYouTubeId(url);
        if (id) {
          seen.add(url);
          result.push({ type: "youtube", id, url });
        }
      }
    };

    for (const url of galleryOrder) pushEntry(url);
    for (const url of images) pushEntry(url);
    for (const url of youtubeVideos) pushEntry(url);
    return result;
  }, [images, youtubeVideos, galleryOrder]);

  const safeIdx = slides.length > 0 ? Math.min(activeIdx, slides.length - 1) : 0;
  const prevSlide = () => setActiveIdx((i) => (i <= 0 ? slides.length - 1 : i - 1));
  const nextSlide = () => setActiveIdx((i) => (i >= slides.length - 1 ? 0 : i + 1));

  if (slides.length === 0) return null;

  return (
    <div className="rounded-[4px] border border-[#DCE3EC] bg-white p-4 sm:p-6 shadow-xs space-y-4">
      <div className="relative aspect-[16/8] sm:aspect-[21/9] rounded-[4px] overflow-hidden bg-[#F5F7FA] border border-[#DCE3EC]">
        <div
          className="flex h-full w-full transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${safeIdx * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div key={slide.type === "image" ? slide.src + idx : slide.id + idx} className="relative h-full w-full shrink-0">
              {slide.type === "image" ? (
                <Image
                  src={slide.src}
                  alt={`${title} ছবি ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  sizes="100vw"
                  className="object-cover"
                />
              ) : (
                <iframe
                  src={getYouTubeEmbedUrl(slide.id)}
                  title={`${title} ভিডিও ${idx + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0 bg-black"
                />
              )}
            </div>
          ))}
        </div>

        {topLeftBadge}

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="আগের মিডিয়া"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-[4px] bg-[#062A53]/80 hover:bg-[#0054A6] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="পরের মিডিয়া"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-[4px] bg-[#062A53]/80 hover:bg-[#0054A6] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
          {slides.map((slide, idx) => (
            <button
              key={slide.type === "image" ? slide.src + idx : slide.id + idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={slide.type === "image" ? `ছবি ${idx + 1} দেখুন` : `ভিডিও ${idx + 1} দেখুন`}
              className={`relative aspect-[16/10] rounded-[4px] overflow-hidden border-2 bg-[#F5F7FA] cursor-pointer transition-all ${
                idx === safeIdx ? "border-[#0054A6]" : "border-[#DCE3EC] opacity-75 hover:opacity-100"
              }`}
            >
              {slide.type === "image" ? (
                <Image src={slide.src} alt="" fill sizes="160px" className="object-cover" />
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getYouTubeThumbUrl(slide.id)}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <span className="w-7 h-7 rounded-full bg-[#D91E2A] text-white flex items-center justify-center shadow-sm">
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    </span>
                  </span>
                </>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
