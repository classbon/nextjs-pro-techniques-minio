import { decode } from 'blurhash';

export const getBlurDataURL = (hash: string, width: number, height: number): string | null => {
  if (typeof window === 'undefined') {
    // If running on the server, return null or a fallback value
    return null;
  }

  const pixels = decode(hash, width, height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to get 2D context from canvas');
  }

  const imageData = ctx.createImageData(width, height);
  imageData.data.set(pixels);
  ctx.putImageData(imageData, 0, 0);

  return canvas.toDataURL();
};
