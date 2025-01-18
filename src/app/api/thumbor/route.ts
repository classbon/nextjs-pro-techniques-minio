import { generateThumborUrl } from "@/app/lib/thumbor";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const url = new URL(request.url);
    const imagePath = url.searchParams.get('imagePath');
    const width = parseInt(url.searchParams.get('width') || '200');
    const height = parseInt(url.searchParams.get('height') || '0');


    if (!imagePath || isNaN(width) || isNaN(height)) {
        return new Response(JSON.stringify({error: 'Missing parameters'}), {status: 400});
    }

    const singedUrl = generateThumborUrl(imagePath, width, height);
    console.log(singedUrl);
    const imageResponse = await fetch(singedUrl);

    if(!imageResponse.ok) {
        throw new Error('Failed to fetch image');
    }

    return new Response(imageResponse.body, {
        headers: {
            'Content-Type': imageResponse.headers.get('Content-Type') || 'image/webp',
            'Cache-Control': 'public, max-age=31536000, immutable', // 1 year
        },
    });

}