"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProfileImage({
  src,
  alt,
  fallbackLetter,
}: {
  src: string;
  alt: string;
  fallbackLetter: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-6xl font-bold text-white/15">
          {fallbackLetter}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
      className="object-cover transition duration-500 group-hover:scale-105"
      onError={() => setFailed(true)}
    />
  );
}
