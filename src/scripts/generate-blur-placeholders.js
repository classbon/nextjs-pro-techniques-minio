import sharp from "sharp";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Define __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, "../../public/product-images"); // Directory where your high-res images are

console.log("Start processing images...");

// Process each image in the source directory
fs.readdirSync(sourceDir).forEach((file) => {
  const inputFilePath = path.join(sourceDir, file);

  sharp(inputFilePath)
    .resize(8) // Resize to low resolution, e.g., 8 pixels wide
    .blur(90) // Apply a blur effect
    .toFormat("jpeg", { quality: 30 }) // Use low quality to reduce size
    .toBuffer() // Convert the d:\Classbon\Courses\nextjs-pro-techniques\nextjs-pro-techniques-minio\public\product-imagesprocessed image to a buffer
    .then((buffer) => {
      // Convert buffer to base64 and log it
      const base64Data = `data:image/jpeg;base64,${buffer.toString("base64")}`;
      console.log(`Base64 for ${file}:`, base64Data);
    })
    .catch((err) => console.error("Error processing image:", err));
});

console.log("Image processing complete.");
