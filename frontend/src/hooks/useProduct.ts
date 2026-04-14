import { useState, useEffect } from "react";
import { api } from "../services/api";
import type { Product } from "../types/Product";

export function useProducts(pageLimit: number) {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchProducts = async (pageNumber: number) => {
    setIsLoading(true);
    try {
      const offset = pageNumber * pageLimit;
      const response = await api.get(
        `/products/?limit=${pageLimit}&offset=${offset}`,
      );
      setProducts(response.data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const searchProducts = async (query: string) => {
    setIsLoading(true);
    try {
      const response = await api.get(`/products/search/?q=${query}`);
      setProducts(response.data);
    } catch (error) {
      console.error("Search error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!searchQuery) {
      fetchProducts(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [page, searchQuery]);

  return {
    products,
    page,
    setPage,
    isLoading,
    searchQuery,
    setSearchQuery,
    searchProducts,
    fetchProducts,
  };
}
