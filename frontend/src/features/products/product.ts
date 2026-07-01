export type ProductStatus = "active" | "passive";

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
};

export type ProductsResponse = {
  success: boolean;
  count: number;
  data: Product[];
};