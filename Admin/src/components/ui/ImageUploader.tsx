"use client";

import Image from "next/image";
import { ChangeEvent, useState } from "react";
import { AlertCircle, ImagePlus, Loader2, Star, Trash2 } from "lucide-react";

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
}

export function MultiImageUploader({
  label = "Product Gallery Images (Select Card Thumbnail)",
  folder,
  images,
  thumbnail,
  onChange,
}: MultiImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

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
    await deleteUploadedMedia(targetUrl);
  };

  return (
    <div className="space-y-3">
      <div className="space-y-0.5">
        <span className="block text-xs font-bold uppercase text-slate-500">{label}</span>
        <span className="block text-[11px] text-slate-500">
          Click <strong className="text-[#0054A6]">Set Thumb</strong> to choose card cover (1st image by default)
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

      {images.length > 0 && (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2">
          {images.map((url, idx) => {
            const isThumb = (thumbnail || images[0]) === url;
            return (
              <div
                key={`${url}-${idx}`}
                className={`rounded-[4px] border overflow-hidden bg-white ${
                  isThumb ? "border-[#0054A6] ring-1 ring-[#0054A6] shadow-xs" : "border-[#DCE3EC]"
                }`}
              >
                <div className="relative aspect-[4/3] bg-[#F5F7FA]">
                  <Image src={url} alt={`Gallery ${idx + 1}`} fill sizes="120px" className="object-cover" />
                  {isThumb && (
                    <span className="absolute top-1 left-1 px-1 py-0.5 rounded-[3px] bg-[#0054A6] text-white text-[9px] leading-none font-bold">
                      Thumb
                    </span>
                  )}
                </div>
                <div className="p-0.5 flex items-center justify-between gap-0.5 bg-white border-t border-[#DCE3EC]">
                  <button
                    type="button"
                    onClick={() => onChange(images, url)}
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
                    onClick={() => handleRemove(url)}
                    aria-label="Remove image"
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
