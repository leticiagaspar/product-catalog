import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, Package, Ruler } from "lucide-react";
import { useProductDetails } from "../hooks/useProductDetails";
import type { Review } from "../types/Product";

export function ProductDetails() {
  const { id } = useParams<{ id: string }>();

  const { product, loading, error } = useProductDetails(id);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-[#c5a059] uppercase tracking-widest text-sm">
        Buscando detalhes do acervo...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-red-500 uppercase tracking-widest">
        {error || "Peça não encontrada."}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-5 py-20 font-sans">
      <div className="max-w-[900px] mx-auto">
        <Link
          to="/catalog"
          className="text-zinc-500 hover:text-[#c5a059] flex items-center gap-2 mb-10 uppercase text-[0.7rem] tracking-[2px] transition-colors w-fit"
        >
          <ArrowLeft size={14} /> Voltar ao Catálogo
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <span className="text-[#c5a059] text-[0.6rem] tracking-[4px] uppercase">
              {product.categoria_produto.replace("_", " ")}
            </span>
            <h1 className="text-3xl font-extralight tracking-[2px] mt-2 mb-6 uppercase">
              {product.nome_produto}
            </h1>

            <div className="flex items-center gap-4 mb-10">
              <div className="flex items-center text-[#c5a059]">
                <Star size={16} fill="#c5a059" />
                <span className="ml-2 font-bold">
                  {product.media_avaliacoes || 0}
                </span>
              </div>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-500 text-xs tracking-[1px] uppercase">
                {product.total_vendas || 0} Unidades Vendidas
              </span>
            </div>

            <div className="border-t border-zinc-800 pt-8 space-y-4">
              <h3 className="text-zinc-500 text-[0.6rem] tracking-[3px] uppercase mb-6">
                Especificações Técnicas
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3 text-zinc-300">
                  <Ruler size={16} className="text-[#c5a059]" />
                  <span className="text-sm font-light">
                    {product.comprimento_centimetros} x{" "}
                    {product.largura_centimetros} x {product.altura_centimetros}{" "}
                    cm
                  </span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <Package size={16} className="text-[#c5a059]" />
                  <span className="text-sm font-light">
                    {product.peso_produto_gramas}g
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#111] p-8 border border-[#c5a059]/20 shadow-[-10px_0_30px_rgba(0,0,0,0.3)] h-[600px] overflow-y-auto">
            <h3 className="text-[#c5a059] text-xs tracking-[3px] uppercase mb-8 border-b border-zinc-800 pb-4">
              Relatos de Clientes ({product.reviews?.length || 0})
            </h3>

            <div className="space-y-8">
              {product.reviews?.length > 0 ? (
                product.reviews.map((rev: Review) => (
                  <div
                    key={rev.id_avaliacao}
                    className="pb-6 border-b border-zinc-900/50 last:border-0"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="flex gap-1 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              size={10}
                              fill={
                                i < rev.avaliacao ? "#c5a059" : "transparent"
                              }
                              color={i < rev.avaliacao ? "#c5a059" : "#333"}
                            />
                          ))}
                        </div>
                        <h4 className="text-white text-xs tracking-wider uppercase font-semibold">
                          {rev.titulo_comentario || "Avaliação"}
                        </h4>
                      </div>
                      <span className="text-zinc-600 text-[0.6rem] tracking-widest">
                        {rev.data_comentario
                          ? new Date(rev.data_comentario).toLocaleDateString(
                              "pt-BR",
                            )
                          : ""}
                      </span>
                    </div>

                    <p className="text-zinc-400 text-sm italic font-light leading-relaxed">
                      "{rev.comentario || "Sem comentários adicionais."}"
                    </p>
                  </div>
                ))
              ) : (
                <div className="text-center pt-10">
                  <p className="text-zinc-600 text-xs uppercase tracking-widest">
                    Nenhum relato registrado para esta peça exclusiva.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
