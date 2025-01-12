
'use client';

import { getBlurDataURL } from '@/utils/blur-hash';
import Image from 'next/image';
import { useEffect, useState } from 'react';

type Props = {
    src: string;
    hoverSrc: string;
    alt: string;
    blurUrl: string;
}
export default function HoverImage({src, hoverSrc, alt, blurUrl}: Props) {
  const [blurDataURL, setBlurDataURL] = useState<string | null>(null);

  useEffect(() => {
    if(blurUrl) {
      const width = 32;
      const height = 32;
      const url = getBlurDataURL(blurUrl, width, height);
      setBlurDataURL(url);
    }
  }, [blurUrl])
  // State to manage the current image source
  return (
    <div className="relative w-[306px] h-[306px] overflow-hidden group">
    {/* Default Image */}
    <Image
      src={src}
      alt={alt}
      width={306}
      height={306}
      placeholder= {blurDataURL ? 'blur' : 'empty'}
      blurDataURL={blurDataURL || undefined}
      className="absolute rounded-2xl inset-0 object-cover opacity-100 group-hover:opacity-0 transition-opacity duration-350"
    />

    {/* Hover Image */}
    <Image
      src={hoverSrc}
      alt="Hover Image"
      width={306}
      height={306}
      className="absolute inset-0 rounded-2xl object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-350"
    />
  </div>
  );
}
