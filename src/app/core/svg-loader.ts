'use client';
import { ImageLoaderProps } from "next/image"
import { CDN_URL } from "../configs/global"
const SvgLoader = ({src}: ImageLoaderProps) => {
    return `${CDN_URL}${src}`;
}

export default SvgLoader