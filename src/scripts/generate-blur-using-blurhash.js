import sharp from "sharp";
import fs from "fs";
import path from "path";
import { encode } from "blurhash";
import { fileURLToPath } from "url";

// Define __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, "../../public/product-images"); // Directory where your high-res images are

// Helper function to encode Blurhash
async function getBlurhash(filePath) {
  const image = await sharp(filePath)
    .raw()
    .ensureAlpha() // Ensure the image has an alpha channel
    .resize(8, 8, { // Resize to a manageable size for encoding
      fit: "inside",
    })
    .toBuffer({ resolveWithObject: true });

  const { data, info } = image;

  // Encode the image data using Blurhash
  return encode(new Uint8ClampedArray(data), info.width, info.height, 4, 4); // Use componentsX = 4, componentsY = 4
}

// Process each image in the source directory
fs.readdirSync(sourceDir).forEach((file) => {
  const inputFilePath = path.join(sourceDir, file);

  getBlurhash(inputFilePath)
    .then((hash) => {
      console.log(`Blurhash for ${file}:`, hash);
    })
    .catch((err) => console.error("Error processing image:", err));
});
