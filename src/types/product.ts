export type ProductColor = {
  id: number;
  product_id: number;
  color: string;
  color_en: string;
  stock: number;
  images: string[];
  special: boolean;
};

export type Product = {
  id: number;
  title: string;
  design: string;
  size: string;
  price: number;
  description: string | null;
  specification: string | null;
  product_colors: ProductColor[];
};