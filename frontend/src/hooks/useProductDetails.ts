import { useState, useEffect } from "react";
import { api } from "../services/api";
import type { ProductDetail } from "../types/Product";

export function useProductDetails(id: string | undefined) {
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      if (!id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const [productRes, reviewsRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/products/${id}/reviews`),
        ]);

        setProduct({
          ...productRes.data,
          reviews: reviewsRes.data,
        });
      } catch (err) {
        console.error("Erro ao carregar detalhes do produto:", err);
        setError("Não foi possível carregar os detalhes desta peça.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  return { product, loading, error };
}
