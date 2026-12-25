import { useState } from "react";
import { uploadImage, addImageToColor } from "../services/imageService";

type ImageUploaderProps = {
    colorId: number;
};

export default function ImageUploader({ colorId }: ImageUploaderProps) {
    const [file, setFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    async function handleUpload() {
        if (!file) return;

        try {
            setIsLoading(true);

            // آپلود تصویر در Storage
            const result = await uploadImage(file);

            // ذخیره آدرس تصویر در دیتابیس
            await addImageToColor(colorId, result.publicUrl);

            // نمایش تصویر
            setImageUrl(result.publicUrl);

            console.log("File path:", result.path);
            console.log("Public URL:", result.publicUrl);
        }
        catch (error) {
            console.error("خطا در آپلود تصویر:", error);
        }
        finally {
            setIsLoading(false);
        }
    }

    return (
        <div>
            <input
                type="file"
                accept="image/jpeg,image/webp"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />

            <button onClick={handleUpload} disabled={!file || isLoading}>
                {isLoading ? "در حال آپلود..." : "آپلود تصویر"}
            </button>

            {imageUrl && (
                <img src={imageUrl} alt="Uploaded carpet" width="300" />
            )}
        </div>
    );
}