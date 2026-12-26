"use client";

import type { ImageLoaderProps } from "next/image";

export default function imgixImageLoader(square = false) {
  return ({ src, width, quality }: ImageLoaderProps) => {
    const query = new URLSearchParams({
      w: String(width),
      q: String(quality ?? 85),
      fit: square ? "crop" : "max",
    });
    if (square) {
      query.set("h", String(width));
      query.set("crop", "edges");
    }
    return "https://krunal-desai.imgix.net/" + encodeURIComponent(src) + "?" + query;
  };
}
