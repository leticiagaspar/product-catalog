import { AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface ErrorScreenProps {
  message?: string | null;
}

export function ErrorScreen({ message }: Readonly<ErrorScreenProps>) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-6 text-center">
      <AlertCircle size={48} className="text-red-900/50 mb-6" />

      <h2 className="text-white text-xl font-light tracking-widest uppercase mb-2">
        Ops! Algo deu errado
      </h2>

      <p className="text-zinc-500 text-sm mb-8 max-w-xs">
        {message ||
          "Não conseguimos encontrar o produto que você está procurando."}
      </p>

      <Link
        to="/catalog"
        className="flex items-center gap-2 text-[#c5a059] text-xs tracking-widest uppercase hover:underline"
      >
        <ArrowLeft size={14} /> Voltar ao catálogo
      </Link>
    </div>
  );
}
