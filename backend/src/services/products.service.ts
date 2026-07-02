import { findAllProducts , createProduct} from "../repositories/products.repository";
import type {CreateProductInput} from "../types/product.types"

export async function getAllProducts() {
  const products = await findAllProducts();

  return products;
}

export async function addProduct(data:CreateProductInput) {
     if (!data.name || data.name.trim().length < 2) {
    throw new Error("Ürün adı en az 2 karakter olmalıdır.");
  }

  if (!data.category || data.category.trim().length < 2) {
    throw new Error("Kategori en az 2 karakter olmalıdır.");
  }

  if (Number.isNaN(Number(data.price)) || Number(data.price) <= 0) {
    throw new Error("Fiyat 0'dan büyük olmalıdır.");
  }

  if (Number.isNaN(Number(data.stock)) || Number(data.stock) < 0) {
    throw new Error("Stok negatif olamaz.");
  }

  if (data.status !== "active" && data.status !== "passive") {
    throw new Error("Geçersiz ürün durumu.");
  }

  const productToCreate:CreateProductInput = {
    name: data.name.trim(),
    category: data.category.trim(),
    price: Number(data.price),
    stock: Number(data.stock),
    status: data.status,
  }

  return createProduct(productToCreate);
}
