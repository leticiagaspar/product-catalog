import { Link } from "react-router-dom";
import {
  Search,
  ChevronRight,
  ArrowLeft,
  ChevronLeft,
  Shield,
} from "lucide-react";
import { ProductCard } from "../components/catalog/ProductCard";
import { useProducts } from "../hooks/useProduct";

export function Catalog() {
  const PAGE_LIMIT = 12;

  const {
    products,
    page,
    setPage,
    isLoading,
    searchQuery,
    setSearchQuery,
    searchProducts,
    fetchProducts,
  } = useProducts(PAGE_LIMIT);

  const handleSearch = async (e: React.BaseSyntheticEvent) => {
    e.preventDefault();
    setPage(0);

    if (!searchQuery) {
      return fetchProducts(0);
    }
    await searchProducts(searchQuery);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#eaeaea] px-5 py-[60px] font-sans selection:bg-[#c5a059] selection:text-black">
      <div className="max-w-[1100px] mx-auto">
        <nav className="flex justify-between items-center mb-[50px]">
          <Link
            to="/"
            className="text-[#444] inline-flex items-center gap-2 text-[0.7rem] tracking-[2px] uppercase transition-all duration-300 hover:text-[#c5a059]"
          >
            <ArrowLeft size={14} /> Início
          </Link>
          <Link
            to="/admin"
            className="px-4 py-2 border border-[#c5a059]/50 text-[#c5a059] text-[0.7rem] tracking-[2px] uppercase transition-all duration-500 hover:bg-[#c5a059] hover:text-black hover:shadow-[0_0_20px_rgba(197,160,89,0.3)]"
          >
            Painel <Shield size={14} className="inline ml-1" />
          </Link>
        </nav>

        <header className="flex justify-between items-center mb-[80px] flex-wrap gap-10">
          <div className="relative">
            <h1 className="text-white text-[1.8rem] font-extralight tracking-[6px] uppercase m-0">
              Nosso <span className="text-[#c5a059]">Acervo</span>
            </h1>
            <div className="w-8 h-[1px] bg-[#c5a059] mt-3" />
          </div>

          <form
            className="flex items-center relative group"
            onSubmit={handleSearch}
          >
            <input
              className="bg-transparent border-0 border-b border-[#333] text-white py-2 pr-10 w-[240px] outline-none transition-all duration-500 ease-in-out text-[0.9rem] placeholder:text-[#444] focus:border-[#c5a059] focus:w-[320px] focus:ring-0"
              type="search"
              placeholder="Buscar peça"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="bg-transparent border-none cursor-pointer p-1 absolute right-0 transition-transform duration-300 group-hover:scale-110"
            >
              <Search size={18} className="text-[#c5a059] stroke-[1.5]" />
            </button>
          </form>
        </header>

        {isLoading ? (
          <div className="flex justify-center items-center h-[300px]">
            <div className="w-10 h-10 border border-[#222] border-t-[#c5a059] rounded-full animate-spin" />
          </div>
        ) : (
          <>
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((item) => (
                <ProductCard key={item.id_produto} product={item} />
              ))}
            </section>

            {products.length === 0 && (
              <div className="text-center py-24">
                <p className="text-[#333] tracking-[4px] text-xs uppercase">
                  Nenhum item encontrado nesta seleção
                </p>
              </div>
            )}
          </>
        )}

        {!searchQuery && !isLoading && (
          <nav className="flex justify-center items-center mt-20 gap-8">
            <button
              className="p-3 border border-[#c5a059] text-[#c5a059] transition-all duration-300 disabled:border-[#222] disabled:text-[#333] disabled:cursor-not-allowed hover:not-disabled:bg-[#c5a059] hover:not-disabled:text-black active:scale-95"
              onClick={() => setPage(page - 1)}
              disabled={page === 0}
            >
              <ChevronLeft size={16} />
            </button>

            <span className="text-[#555] text-[0.7rem] tracking-[4px] font-light">
              Página {page + 1}
            </span>

            <button
              className="p-3 border border-[#c5a059] text-[#c5a059] transition-all duration-300 disabled:border-[#222] disabled:text-[#333] disabled:cursor-not-allowed hover:not-disabled:bg-[#c5a059] hover:not-disabled:text-black active:scale-95"
              onClick={() => setPage(page + 1)}
              disabled={products.length < PAGE_LIMIT}
            >
              <ChevronRight size={16} />
            </button>
          </nav>
        )}
      </div>
    </main>
  );
}
