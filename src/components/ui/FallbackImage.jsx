"use client";

import { useState } from "react";
import Image from "next/image";

/** Shared placeholder shown whenever an image is missing or fails to load. */
export const DEFAULT_IMAGE = "/images/placeholders/default.png";

/**
 * Drop-in wrapper around next/image that guarantees something always
 * renders: if `src` is empty, or the file 404s / fails to decode, it
 * swaps in the shared HashTech default placeholder instead of leaving a
 * broken image. All other next/image props pass straight through.
 */
export default function FallbackImage({ src, alt = "", ...props }) {
  const [failed, setFailed] = useState(false);
  const resolved = failed || !src ? DEFAULT_IMAGE : src;
  return (
    <Image
      src={resolved}
      alt={alt}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
