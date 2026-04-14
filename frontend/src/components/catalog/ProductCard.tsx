import { Package, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "../../types/Product";

export function ProductCard({ product }: Readonly<{ product: Product }>) {
  return (
    <article className="bg-[#111] border border-[#222] p-[35px_25px] transition-all duration-500 ease-out relative flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6),0_0_0_1px_#c5a059] group overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c5a059] to-transparent opacity-30"
        aria-hidden="true"
      />

      <div>
        <Package
          size={20}
          className="text-[#c5a059] mb-5"
          strokeWidth={1}
          aria-hidden="true"
        />
        <span className="block text-[#555] text-[0.65rem] tracking-[2px] mb-3 uppercase">
          {product.categoria_produto.replaceAll("_", " ")}
        </span>
        <h3 className="m-0 text-white text-[1.05rem] font-light leading-relaxed tracking-wide">
          {product.nome_produto}
        </h3>
      </div>

      <Link
        to={`/product/${product.id_produto}`}
        className="no-underline text-[#c5a059] flex items-center justify-end mt-[25px] h-[30px] transition-colors duration-300 hover:text-white"
        aria-label={`View details for ${product.nome_produto}`}
      >
        Saiba mais{" "}
        <ChevronRight
          size={14}
          aria-hidden="true"
          className="ml-[5px] transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}
