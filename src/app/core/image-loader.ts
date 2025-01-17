'use client';
import { ImageLoaderProps } from "next/image"
import { NEXT_PUBLIC_INTERNAL_API_URL } from "../configs/global"
const ImageLoader = ({src, width, quality}: ImageLoaderProps) => {

    const params = new URLSearchParams({
        imagePath: src,
        width: width.toString(),
        height: '0',
        ...(quality && {quality: quality.toString()})
    })
    return `${NEXT_PUBLIC_INTERNAL_API_URL}/thumbor?${params.toString()}`;
}

export default ImageLoader