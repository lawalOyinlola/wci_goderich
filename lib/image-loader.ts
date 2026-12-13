"use client";

import type { ImageLoaderProps } from "next/image";
import { IMAGE_VARIANTS } from "@/lib/image-variants";
import { isCloudinaryUrl } from "@/lib/utils/cloudinary";

/**
 * Site-wide next/image loader. It keeps every image off Vercel's Image
 * Optimization API: the plan's optimization quota ran out, and each size not
 * yet cached then failed with 402 OPTIMIZED_IMAGE_REQUEST_PAYMENT_REQUIRED,
 * so hero slides and photos broke depending on the screen width.
 *
 * - Cloudinary images: Cloudinary resizes them (see cloudinaryWithWidth).
 * - Local files with pre-generated variants (lib/image-variants.ts): the
 *   smallest WebP variant at least as wide as the requested width.
 * - Other local files: served as they are. `?w=` only keeps each srcset
 *   entry distinct. Add large images to scripts/optimize-images.mjs.
 * - Other hosts: returned unchanged.
 */
export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (isCloudinaryUrl(src)) {
    return cloudinaryWithWidth(src, width);
  }

  const variants = IMAGE_VARIANTS[src];
  if (variants) {
    const best =
      variants.widths.find((w) => w >= width) ?? variants.widths.at(-1);
    return `${variants.base}-${best}.webp`;
  }

  if (src.startsWith("/")) {
    return `${src}?w=${width}`;
  }

  return src;
}

// Cloudinary transformation parameter keys (w_, c_, q_, f_, e_ ...). A path
// segment counts as a transformation only when every comma-separated part
// starts with one of these, so folder names such as "my_folder" do not.
const TRANSFORM_KEYS = new Set(
  (
    "a ac af ar b bo br c co cs d dl dn dpr du e eo f fl fn fps g h if ki l " +
    "o p pg q r so sp t u vc vs w x y z"
  ).split(" "),
);

function isTransformation(segment: string): boolean {
  return segment.split(",").every((part) => {
    const underscore = part.indexOf("_");
    return underscore > 0 && TRANSFORM_KEYS.has(part.slice(0, underscore));
  });
}

/**
 * Adds a `c_limit,w_<width>` step after the URL's own transformations and
 * before the version or public ID. Running last, the limit caps the final
 * width even when an earlier step crops or resizes, and it never upscales.
 */
function cloudinaryWithWidth(src: string, width: number): string {
  const marker = "/upload/";
  const at = src.indexOf(marker);
  if (at === -1) return src;

  const head = src.slice(0, at + marker.length);
  const segments = src.slice(at + marker.length).split("/");
  let insertAt = 0;
  while (
    insertAt < segments.length - 1 &&
    isTransformation(segments[insertAt])
  ) {
    insertAt++;
  }

  segments.splice(insertAt, 0, `c_limit,w_${width},f_auto,q_auto`);
  return head + segments.join("/");
}
