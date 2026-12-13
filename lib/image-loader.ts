"use client";

import type { ImageLoaderProps } from "next/image";
import { isCloudinaryUrl } from "@/lib/utils/cloudinary";

/**
 * Site-wide next/image loader. It keeps every image off Vercel's Image
 * Optimization API: the plan's optimization quota ran out, and each size not
 * yet cached then failed with 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED,
 * so hero slides and photos broke depending on the screen width.
 *
 * - Cloudinary images: Cloudinary resizes them. A `c_limit,w_<width>` step is
 *   chained in front of the URL's own transformations, so it never upscales.
 * - Local files in /public: served as they are from the CDN. Keep them
 *   pre-compressed (WebP, sized for their largest use). `?w=` only keeps each
 *   srcset entry distinct; the file is the same.
 * - Other hosts: returned unchanged.
 */
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (isCloudinaryUrl(src)) {
    const marker = "/upload/";
    const at = src.indexOf(marker);
    if (at !== -1) {
      const head = src.slice(0, at + marker.length);
      const tail = src.slice(at + marker.length);
      return `${head}c_limit,w_${width},f_auto,q_auto/${tail}`;
    }
    return src;
  }

  if (src.startsWith("/")) {
    return `${src}?w=${width}`;
  }

  return src;
}
