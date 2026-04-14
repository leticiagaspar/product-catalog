import { useState, useEffect } from "react";
import { api } from "../services/api";
import type { Product } from "../types/Product";

export function useAdmin() {
  const [produtos, setProdutos] = useState<Product[]>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(
    null,
  );

  const initialData = {
    nome_produto: "",
    categoria_produto: "ELETROELETRONICOS",
    peso_produto_gramas: 0,
    comprimento_centimetros: 0,
    altura_centimetros: 0,
    largura_centimetros: 0,
  };

  const [formData, setFormData] = useState<Partial<Product>>(initialData);

  const carregarProdutos = async () => {
    try {
      const response = await api.get("/products/");
      setProdutos(response.data);
    } catch (error) {
      console.error("Erro ao carregar acervo", error);
    }
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  const handleOpenPanel = (produto?: Product) => {
    if (produto) {
      setEditingProduct(produto);
      setFormData(produto);
    } else {
      setEditingProduct(null);
      setFormData(initialData);
    }
    setIsPanelOpen(true);
  };

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    try {
      const payload = {
        nome_produto: formData.nome_produto,
        categoria_produto: formData.categoria_produto,
        peso_produto_gramas: formData.peso_produto_gramas,
        comprimento_centimetros: formData.comprimento_centimetros,
        altura_centimetros: formData.altura_centimetros,
        largura_centimetros: formData.largura_centimetros,
      };

      if (editingProduct?.id_produto) {
        await api.put(`/products/${editingProduct.id_produto}`, payload);
      } else {
        await api.post("/products/", payload);
      }

      setIsPanelOpen(false);
      carregarProdutos();
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar a peça.");
    }
  };

  const excluirProduto = async (id: string) => {
    if (confirm("Deseja remover esta peça?")) {
      try {
        await api.delete(`/products/${id}`);
        carregarProdutos();
      } catch (error) {
        alert("Erro ao excluir.");
      }
    }
  };

  return {
    produtos,
    isPanelOpen,
    setIsPanelOpen,
    formData,
    setFormData,
    editingProduct,
    handleOpenPanel,
    handleSubmit,
    excluirProduto,
  };
}
