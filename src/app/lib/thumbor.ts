import { THUMBOR_BASE_URL, THUMBOR_SECURITY_KEY } from "../configs/global";
import crypto from 'crypto';

export function generateThumborUrl(imagePath: string, width: number, height: number): string {
    if (!THUMBOR_SECURITY_KEY) {
        throw new Error("Thumbor security key is not defined");
    }

    const thumborPath = `${width}x${height}/${imagePath}`;

    console.log(THUMBOR_SECURITY_KEY);
    const hmac = crypto.createHmac('sha1', THUMBOR_SECURITY_KEY);
    hmac.update(thumborPath);

    const signature = hmac.digest('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_');

    return `${THUMBOR_BASE_URL}/${signature}/${thumborPath}`;
}