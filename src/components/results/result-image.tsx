"use client";

import { useEffect, useMemo, useState } from "react";

import { toPreviewSrc } from "@/lib/assets/preview-source";

interface ResultImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

export function ResultImage({ src, alt, caption = "结果图预览", className = "" }: ResultImageProps) {
  const [loadFailed, setLoadFailed] = useState(false);
  const previewSrc = useMemo(() => toPreviewSrc(src), [src]);

  useEffect(() => {
    setLoadFailed(false);
  }, [previewSrc]);

  if (loadFailed || previewSrc.length === 0) {
    return (
      <div
        className={`flex aspect-[4/3] items-center justify-center rounded-[1.5rem] border border-dashed border-stone-700 bg-stone-950/60 p-4 ${className}`}
      >
        <div className="max-w-xs text-center">
          <p className="text-sm font-medium text-stone-100">结果图暂时不可预览</p>
          <p className="mt-2 text-xs leading-6 text-stone-400">
            这张图的地址还没有可直接访问的图片内容。你可以上传图片，或填一个真实可打开的图片 URL。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden rounded-[1.5rem] border border-white/10 bg-stone-950 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={previewSrc}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
        onError={() => setLoadFailed(true)}
      />
      <div className="border-t border-white/10 bg-black/25 px-4 py-3">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-400">{caption}</p>
      </div>
    </div>
  );
}
