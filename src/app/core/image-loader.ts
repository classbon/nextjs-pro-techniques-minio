'use client';
import { ImageLoaderProps } from "next/image"
import { CDN_URL } from "../configs/global"
const ImageLoader = ({src}: ImageLoaderProps) => {
    return `${CDN_URL}${src}`;
}

export default ImageLoader