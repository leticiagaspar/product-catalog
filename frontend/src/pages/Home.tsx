import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function Home() {
  const navigate = useNavigate();

  return (
    <main className="overflow-hidden h-screen bg-[#0a0a0a] flex flex-col justify-center items-center text-center p-5 selection:bg-[#c5a059] selection:text-black">
      <h1 className="text-white text-[clamp(2.5rem,8vw,4rem)] font-extralight tracking-[12px] uppercase m-0">
        Um mundo de produtos
      </h1>

      <h2 className="text-[#c5a059] tracking-[5px] uppercase text-[1.9rem] md:text-[2rem] mt-5 font-normal">
        em um só clique
      </h2>

      <button
        onClick={() => navigate("/catalog")}
        className="mt-[50px] py-[18px] px-[45px] bg-transparent text-[#c5a059] border border-[#c5a059] cursor-pointer tracking-[3px] uppercase flex items-center gap-[15px] transition-all duration-400 hover:bg-[#c5a059] hover:text-black hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] active:scale-95 outline-none"
        aria-label="Entrar no catálogo de produtos"
      >
        Entrar no Catálogo <ArrowRight size={20} aria-hidden="true" />
      </button>
    </main>
  );
}
