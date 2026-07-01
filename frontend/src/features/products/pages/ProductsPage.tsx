import { useEffect, useState } from "react";
import { getProducts } from "../services/productsApi";
import type { Product } from "../types";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const productsFromApi = await getProducts();
        setProducts(productsFromApi);
      } catch {
        setError("Ürünler yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Ürünler yükleniyor...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Ürünler</h1>

      <p>Toplam ürün: {products.length}</p>

      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> - {product.category} - ₺
            {product.price} - Stok: {product.stock}
          </li>
        ))}
      </ul>
    </main>
  );
}