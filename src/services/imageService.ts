import { supabase } from "../lib/supabase";

export async function uploadImage(file: File) {
    const fileName = `${crypto.randomUUID()}.${file.name.split(".").pop()}`;

    const { data, error } = await supabase.storage
        .from("carpet-images")
        .upload(fileName, file);

    if (error) {
        throw error;
    }

    const { data: urlData } = supabase.storage
        .from("carpet-images")
        .getPublicUrl(data.path);

    return {
        path: data.path,
        publicUrl: urlData.publicUrl
    };
}

export async function addImageToColor(colorId: number, imageUrl: string) {

    // دریافت تصاویر فعلی این رنگ
    const { data: colorData, error: fetchError } = await supabase
        .from("product_colors")
        .select("images")
        .eq("id", colorId)
        .single();

    if (fetchError) {
        throw fetchError;
    }

    // اضافه کردن آدرس تصویر جدید به تصاویر قبلی
    const updatedImages = [...(colorData.images ?? []), imageUrl];

    // ذخیره آرایه جدید در دیتابیس
    const { error: updateError } = await supabase
        .from("product_colors")
        .update({ images: updatedImages })
        .eq("id", colorId);

    if (updateError) {
        throw updateError;
    }

    return updatedImages;
}