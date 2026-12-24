import { supabase } from "../lib/supabase";
import type { Product } from "../types/product";

export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      product_colors(*)
    `)
    .returns<Product[]>();

  if(error){
    throw error;
  }

  return data ?? [];
}