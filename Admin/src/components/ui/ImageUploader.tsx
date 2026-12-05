"use client";

import Image from "next/image";
import { ChangeEvent, useMemo, useState } from "react";
import { AlertCircle, ExternalLink, FileText, ImagePlus, Loader2, Play, Plus, Star, Trash2, Upload, Video } from "lucide-react";
import { extractYouTubeId, getYouTubeThumbUrl } from "@/lib/youtube";

async function uploadToServer(file: File, folder: string, maxWidth: number): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", folder);
  fd.append("maxWidth", String(maxWidth));
  const res = await fetch("/api/upload", { method: "POST", body: fd });
  const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!res.ok || !data.url) {
    throw new Error(data.error || "Image upload failed");
  }
  return data.url;
}

export async function deleteUploadedMedia(urls: string | string[]) {
  const list = Array.isArray(urls) ? urls.filter(Boolean) : [urls].filter(Boolean);
  if (list.length === 0) return;
  await fetch("/api/upload", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ urls: list }),
  }).catch(() => undefined);
}

interface SingleImageUploaderProps {
  label: string;
  ratioHint?: string;
  helperText?: string;
  folder: string;
  maxWidth?: number;
  value: string;
  onChange: (url: string) => void;
  previewAspect?: string;
  aspectClass?: string;
}

export function SingleImageUploader({
  label,
  ratioHint,
  helperText,
  folder,
  maxWidth = 1920,
  value,
  onChange,
  previewAspect,
  aspectClass,
}: SingleImageUploaderProps) {
  const hint = ratioHint || helperText;
  const aspect = previewAspect || aspectClass || "aspect-[16/5]";
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const previous = value;
      const url = await uploadToServer(file, folder, maxWidth);
      onChange(url);
      if (previous && previous !== url) {
        await deleteUploadedMedia(previous);
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleRemove = async () => {
    const prev = value;
    onChange("");
    if (prev) await deleteUploadedMedia(prev);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase text-slate-500">{label}</span>
        {hint && (
          <span className="px-2 py-0.5 rounded-[4px] bg-blue-50 border border-blue-200 text-[#0054A6] text-[11px] font-bold">
            {hint}
          </span>
        )}
      </div>

      {value ? (
        <div className="relative rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] overflow-hidden">
          <div className={`relative w-full ${aspect}`}>
            <Image src={value} alt={label} fill sizes="640px" className="object-contain bg-white" />
          </div>
          <div className="p-2.5 bg-white border-t border-[#DCE3EC] flex items-center justify-between gap-2">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[#DCE3EC] hover:border-[#0054A6] text-xs font-bold text-[#062A53] cursor-pointer">
              {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ImagePlus className="w-3.5 h-3.5" />}
              <span>{uploading ? "Compressing..." : "Replace Image"}</span>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
            </label>
            <button
              type="button"
              onClick={handleRemove}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] text-xs font-bold text-[#D91E2A] hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center gap-2 py-8 px-4 rounded-[4px] border-2 border-dashed border-[#DCE3EC] hover:border-[#0054A6] bg-[#F5F7FA] cursor-pointer transition-colors">
          {uploading ? (
            <Loader2 className="w-7 h-7 text-[#0054A6] animate-spin" />
          ) : (
            <ImagePlus className="w-7 h-7 text-[#0054A6]" />
          )}
          <span className="text-xs font-bold text-[#062A53]">
            {uploading ? "Compressing with Sharp & uploading..." : "Click to upload image"}
          </span>
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
        </label>
      )}

      {uploadError && (
        <p className="text-xs font-bold text-[#D91E2A] flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{uploadError}</span>
        </p>
      )}
    </div>
  );
}

interface MultiImageUploaderProps {
  label?: string;
  folder: string;
  images: string[];
  thumbnail: string;
  onChange: (images: string[], thumbnail: string) => void;
  youtubeVideos?: string[];
  onYoutubeVideosChange?: (videos: string[]) => void;
  galleryOrder?: string[];
  onGalleryOrderChange?: (order: string[]) => void;
}

export function MultiImageUploader({
  label = "Product Gallery Images (Select Card Thumbnail)",
  folder,
  images,
  thumbnail,
  onChange,
  youtubeVideos = [],
  onYoutubeVideosChange,
  galleryOrder = [],
  onGalleryOrderChange,
}: MultiImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [youtubeInput, setYoutubeInput] = useState("");
  const [youtubeError, setYoutubeError] = useState<string | null>(null);
  const [draggingMediaUrl, setDraggingMediaUrl] = useState<string | null>(null);
  const [dragOverMediaUrl, setDragOverMediaUrl] = useState<string | null>(null);

  const imageSet = useMemo(() => new Set(images), [images]);
  const videoSet = useMemo(() => new Set(youtubeVideos), [youtubeVideos]);

  const orderedMedia = useMemo(() => {
    const seen = new Set<string>();
    const result: string[] = [];
    for (const url of galleryOrder) {
      if ((imageSet.has(url) || videoSet.has(url)) && !seen.has(url)) {
        seen.add(url);
        result.push(url);
      }
    }
    for (const url of images) {
      if (!seen.has(url)) {
        seen.add(url);
        result.push(url);
      }
    }
    for (const url of youtubeVideos) {
      if (!seen.has(url)) {
        seen.add(url);
        result.push(url);
      }
    }
    return result;
  }, [galleryOrder, images, youtubeVideos, imageSet, videoSet]);

  const handleFiles = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    setUploadError(null);
    try {
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const url = await uploadToServer(file, folder, 1400);
        uploadedUrls.push(url);
      }
      const nextImages = [...images, ...uploadedUrls];
      const nextThumb = thumbnail || nextImages[0] || "";
      onChange(nextImages, nextThumb);
      onGalleryOrderChange?.([...orderedMedia, ...uploadedUrls.filter((u) => !orderedMedia.includes(u))]);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Image upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleRemove = async (targetUrl: string) => {
    const nextImages = images.filter((u) => u !== targetUrl);
    const nextThumb = thumbnail === targetUrl ? nextImages[0] || "" : thumbnail;
    onChange(nextImages, nextThumb);
    onGalleryOrderChange?.(orderedMedia.filter((u) => u !== targetUrl));
    await deleteUploadedMedia(targetUrl);
  };

  const handleAddYoutube = () => {
    if (!onYoutubeVideosChange) return;
    const videoId = extractYouTubeId(youtubeInput);
    if (!videoId) {
      setYoutubeError("Please enter a valid YouTube video URL.");
      return;
    }
    const canonical = `https://www.youtube.com/watch?v=${videoId}`;
    const alreadyExists = youtubeVideos.some((v) => extractYouTubeId(v) === videoId);
    if (alreadyExists) {
      setYoutubeError("This YouTube video is already added.");
      return;
    }
    setYoutubeError(null);
    onYoutubeVideosChange([...youtubeVideos, canonical]);
    onGalleryOrderChange?.([...orderedMedia, canonical]);
    setYoutubeInput("");
  };

  const handleRemoveYoutube = (targetUrl: string) => {
    if (!onYoutubeVideosChange) return;
    const removedId = extractYouTubeId(targetUrl);
    const nextVideos = youtubeVideos.filter((u) => u !== targetUrl);
    onYoutubeVideosChange(nextVideos);
    onGalleryOrderChange?.(orderedMedia.filter((u) => u !== targetUrl));
    if (removedId && thumbnail === getYouTubeThumbUrl(removedId)) {
      const nextYtId = nextVideos[0] ? extractYouTubeId(nextVideos[0]) : null;
      onChange(images, images[0] || (nextYtId ? getYouTubeThumbUrl(nextYtId) : ""));
    }
  };

  const handleMediaDrop = (targetUrl: string) => {
    if (!draggingMediaUrl || draggingMediaUrl === targetUrl) {
      setDraggingMediaUrl(null);
      setDragOverMediaUrl(null);
      return;
    }
    const fromIdx = orderedMedia.indexOf(draggingMediaUrl);
    const toIdx = orderedMedia.indexOf(targetUrl);
    if (fromIdx === -1 || toIdx === -1) {
      setDraggingMediaUrl(null);
      setDragOverMediaUrl(null);
      return;
    }
    const nextOrder = [...orderedMedia];
    const [moved] = nextOrder.splice(fromIdx, 1);
    nextOrder.splice(toIdx, 0, moved);

    const nextImages = nextOrder.filter((u) => imageSet.has(u));
    const nextVideos = nextOrder.filter((u) => videoSet.has(u));

    onChange(nextImages, thumbnail);
    onYoutubeVideosChange?.(nextVideos);
    onGalleryOrderChange?.(nextOrder);
    setDraggingMediaUrl(null);
    setDragOverMediaUrl(null);
  };

  return (
    <div className="space-y-3">
      <div className="space-y-0.5">
        <span className="block text-xs font-bold uppercase text-slate-500">{label}</span>
        <span className="block text-[11px] text-slate-500">
          Drag tiles to reorder &bull; Click <strong className="text-[#0054A6]">Thumb</strong> to choose card cover
        </span>
      </div>

      <label className="w-full py-4 px-3 rounded-[4px] border-2 border-dashed border-[#DCE3EC] hover:border-[#0054A6] bg-[#F5F7FA] flex flex-col items-center justify-center gap-1.5 text-center cursor-pointer transition-colors">
        {uploading ? (
          <Loader2 className="w-6 h-6 text-[#0054A6] animate-spin" />
        ) : (
          <ImagePlus className="w-6 h-6 text-[#0054A6]" />
        )}
        <span className="text-[11px] font-bold text-[#062A53]">
          {uploading ? "Uploading..." : "Click to upload image"}
        </span>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          className="hidden"
          disabled={uploading}
        />
      </label>

      {onYoutubeVideosChange && (
        <div className="space-y-1.5">
          <span className="flex items-center gap-1 text-[11px] font-bold uppercase text-slate-500">
            <Video className="w-3.5 h-3.5 text-[#D91E2A]" />
            YouTube Video URL
          </span>
          <div className="flex items-center gap-1.5">
            <input
              type="url"
              value={youtubeInput}
              onChange={(e) => {
                setYoutubeInput(e.target.value);
                if (youtubeError) setYoutubeError(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddYoutube();
                }
              }}
              placeholder="https://youtu.be/... or youtube.com/watch?v=..."
              className="flex-1 min-w-0 h-8 px-2.5 rounded-[4px] border border-[#DCE3EC] bg-white text-xs"
            />
            <button
              type="button"
              onClick={handleAddYoutube}
              className="h-8 px-2.5 rounded-[4px] bg-[#0054A6] hover:bg-[#062A53] text-white text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
          {youtubeError && (
            <p className="text-[11px] font-bold text-[#D91E2A] flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{youtubeError}</span>
            </p>
          )}
        </div>
      )}

      {orderedMedia.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2">
          {orderedMedia.map((url, idx) => {
            const isVideo = videoSet.has(url);
            const vid = isVideo ? extractYouTubeId(url) : null;
            const ytThumb = vid ? getYouTubeThumbUrl(vid) : "";
            const isThumb = isVideo
              ? Boolean(ytThumb && thumbnail === ytThumb)
              : (thumbnail || images[0]) === url;
            const isDraggingThis = draggingMediaUrl === url;
            const isDragOverThis = dragOverMediaUrl === url && draggingMediaUrl !== url;

            return (
              <div
                key={`${url}-${idx}`}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = "move";
                  setDraggingMediaUrl(url);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (dragOverMediaUrl !== url) setDragOverMediaUrl(url);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  handleMediaDrop(url);
                }}
                onDragEnd={() => {
                  setDraggingMediaUrl(null);
                  setDragOverMediaUrl(null);
                }}
                className={`rounded-[4px] border overflow-hidden bg-white cursor-grab active:cursor-grabbing transition-all ${
                  isDraggingThis
                    ? "opacity-45 scale-[0.98]"
                    : isDragOverThis
                      ? "border-[#D91E2A] ring-2 ring-[#D91E2A]/40"
                      : isThumb
                        ? "border-[#0054A6] ring-1 ring-[#0054A6] shadow-xs"
                        : "border-[#DCE3EC]"
                }`}
              >
                {isVideo ? (
                  <div className="relative aspect-[4/3] bg-slate-900 flex items-center justify-center">
                    {ytThumb && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={ytThumb}
                        alt={`YouTube Video ${idx + 1}`}
                        className="w-full h-full object-cover opacity-90 pointer-events-none"
                      />
                    )}
                    {isThumb && (
                      <span className="absolute top-1 left-1 px-1 py-0.5 rounded-[3px] bg-[#0054A6] text-white text-[9px] leading-none font-bold z-10">
                        Thumb
                      </span>
                    )}
                    <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="w-6 h-6 rounded-full bg-[#D91E2A]/95 text-white flex items-center justify-center shadow-sm">
                        <Play className="w-3 h-3 fill-current ml-0.5" />
                      </span>
                    </span>
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] bg-[#F5F7FA]">
                    <Image src={url} alt={`Gallery ${idx + 1}`} fill sizes="120px" className="object-cover pointer-events-none" />
                    {isThumb && (
                      <span className="absolute top-1 left-1 px-1 py-0.5 rounded-[3px] bg-[#0054A6] text-white text-[9px] leading-none font-bold">
                        Thumb
                      </span>
                    )}
                  </div>
                )}

                <div className="p-0.5 flex items-center justify-between gap-0.5 bg-white border-t border-[#DCE3EC]">
                  <button
                    type="button"
                    onClick={() => {
                      if (isVideo) {
                        if (ytThumb) onChange(images, ytThumb);
                      } else {
                        onChange(images, url);
                      }
                    }}
                    className={`flex-1 min-w-0 overflow-hidden inline-flex items-center justify-center gap-0.5 py-0.5 px-1 rounded-[3px] text-[9px] font-bold cursor-pointer ${
                      isThumb
                        ? "bg-[#0054A6]/10 text-[#0054A6]"
                        : "text-slate-600 hover:bg-[#F5F7FA]"
                    }`}
                  >
                    <Star className={`w-2.5 h-2.5 shrink-0 ${isThumb ? "fill-current" : ""}`} />
                    <span className="truncate">{isThumb ? "Cover" : "Thumb"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => (isVideo ? handleRemoveYoutube(url) : handleRemove(url))}
                    aria-label={isVideo ? "Remove YouTube video" : "Remove image"}
                    className="p-0.5 rounded-[3px] text-[#D91E2A] hover:bg-red-50 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {uploadError && (
        <p className="text-xs font-bold text-[#D91E2A] flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{uploadError}</span>
        </p>
      )}
    </div>
  );
}

interface PdfBrochureUploaderProps {
  label?: string;
  folder?: string;
  value: string;
  onChange: (url: string) => void;
}

export function PdfBrochureUploader({
  label = "Vehicle Brochure (PDF)",
  folder = "brochures",
  value,
  onChange,
}: PdfBrochureUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setUploadError("Please select a valid PDF file (.pdf).");
      e.target.value = "";
      return;
    }
    setUploading(true);
    setUploadError(null);
    try {
      const prev = value;
      const url = await uploadToServer(file, folder, 1400);
      onChange(url);
      if (prev && prev !== url) {
        await deleteUploadedMedia(prev);
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "PDF upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleRemove = async () => {
    const prev = value;
    onChange("");
    if (prev) await deleteUploadedMedia(prev);
  };

  const fileLabel = value ? decodeURIComponent(value.split("/").pop() || "brochure.pdf") : "";

  return (
    <div className="space-y-2.5">
      <div className="space-y-0.5">
        <span className="block text-xs font-bold uppercase text-slate-500">{label}</span>
        <span className="block text-[11px] text-slate-500">
          Upload a PDF brochure (stored on Cloudinary for instant client viewing)
        </span>
      </div>

      {value ? (
        <div className="rounded-[4px] border border-[#DCE3EC] bg-[#F5F7FA] p-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-[4px] bg-[#D91E2A]/10 text-[#D91E2A] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#062A53] truncate">{fileLabel}</p>
              <a
                href={`/api/brochure?url=${encodeURIComponent(value)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0054A6] hover:text-[#D91E2A]"
              >
                <span>Open PDF</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <label className="h-7 px-2 rounded-[4px] border border-[#DCE3EC] bg-white hover:bg-[#F5F7FA] text-[10px] font-bold text-[#062A53] inline-flex items-center gap-1 cursor-pointer">
              {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
              <span>Replace</span>
              <input type="file" accept="application/pdf,.pdf" onChange={handleFile} className="hidden" disabled={uploading} />
            </label>
            <button
              type="button"
              onClick={handleRemove}
              aria-label="Remove brochure PDF"
              className="p-1.5 rounded-[4px] text-[#D91E2A] hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <label className="w-full py-3.5 px-3 rounded-[4px] border-2 border-dashed border-[#DCE3EC] hover:border-[#0054A6] bg-[#F5F7FA] flex items-center justify-center gap-2 text-center cursor-pointer transition-colors">
          {uploading ? (
            <Loader2 className="w-5 h-5 text-[#0054A6] animate-spin" />
          ) : (
            <FileText className="w-5 h-5 text-[#D91E2A]" />
          )}
          <span className="text-[11px] font-bold text-[#062A53]">
            {uploading ? "Uploading PDF..." : "Click to upload Brochure (PDF)"}
          </span>
          <input type="file" accept="application/pdf,.pdf" onChange={handleFile} className="hidden" disabled={uploading} />
        </label>
      )}

      {uploadError && (
        <p className="text-xs font-bold text-[#D91E2A] flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{uploadError}</span>
        </p>
      )}
    </div>
  );
}
