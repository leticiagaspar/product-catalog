import { Plus, Trash2, Edit3, X, Save, ArrowLeft, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useAdmin } from "../hooks/useAdmin";
import { NumberInput } from "../components/forms/NumberInput";
import { FormGroup } from "../components/forms/FormGroup";

export function Admin() {
  const {
    produtos,
    isPanelOpen,
    setIsPanelOpen,
    formData,
    setFormData,
    editingProduct,
    handleOpenPanel,
    handleSubmit,
    excluirProduto,
  } = useAdmin();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white px-5 py-[60px] font-sans">
      <div className="max-w-[1100px] mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-[60px] gap-6">
          <div>
            <Link
              to="/catalog"
              className="text-zinc-600 text-[0.7rem] tracking-[2px] flex items-center gap-1 mb-2 hover:text-[#c5a059] transition-colors uppercase"
            >
              <ArrowLeft size={12} /> Voltar ao Catálogo
            </Link>
            <h1 className="text-3xl font-extralight tracking-[5px] uppercase">
              Gestão de <span className="text-[#c5a059]">Acervo</span>
            </h1>
          </div>
          <button
            onClick={() => handleOpenPanel()}
            className="bg-[#c5a059] text-black px-6 py-3 flex items-center gap-2 text-xs font-bold tracking-wider hover:bg-[#d4b577] transition-all active:scale-95"
          >
            <Plus size={16} /> ADICIONAR PEÇA
          </button>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 text-left">
                <th className="p-5 text-zinc-600 text-[0.7rem] tracking-[2px] uppercase font-normal">
                  Peça
                </th>
                <th className="p-5 text-zinc-600 text-[0.7rem] tracking-[2px] uppercase font-normal">
                  Categoria
                </th>
                <th className="p-5 text-zinc-600 text-[0.7rem] tracking-[2px] uppercase font-normal text-right">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((p) => (
                <tr
                  key={p.id_produto}
                  className="border-b border-zinc-900/50 hover:bg-zinc-900/30 transition-colors"
                >
                  <td className="p-5 flex items-center gap-4 text-sm">
                    <Package size={16} className="text-[#c5a059] opacity-50" />
                    {p.nome_produto}
                  </td>
                  <td className="p-5 text-zinc-500 text-xs uppercase tracking-wider">
                    {p.categoria_produto.replace("_", " ")}
                  </td>
                  <td className="p-5 text-right space-x-4">
                    <button
                      onClick={() => handleOpenPanel(p)}
                      className="text-zinc-600 hover:text-[#c5a059] transition-colors"
                      title="Editar"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button
                      onClick={() => excluirProduto(p.id_produto)}
                      className="text-zinc-600 hover:text-red-800 transition-colors"
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <button
        type="button"
        aria-label="Fechar painel"
        className={`fixed inset-0 bg-black/70 z-[90] transition-opacity duration-300 border-none cursor-default ${
          isPanelOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsPanelOpen(false)}
      />

      <aside
        className={`fixed top-0 right-0 h-screen w-full max-w-[450px] bg-[#111] border-l border-[#c5a059]/20 p-10 z-[100] overflow-y-auto transition-transform duration-500 ease-out shadow-[-20px_0_50px_rgba(0,0,0,0.5)] ${
          isPanelOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-lg font-extralight tracking-[3px] uppercase">
            {editingProduct ? "Editar Peça" : "Nova Peça"}
          </h2>
          <button
            onClick={() => setIsPanelOpen(false)}
            className="text-zinc-600 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <FormGroup label="Nome da Peça">
            <input
              className="w-full bg-transparent border-b border-zinc-800 py-2 outline-none focus:border-[#c5a059] transition-colors text-sm"
              value={formData.nome_produto}
              onChange={(e) =>
                setFormData({ ...formData, nome_produto: e.target.value })
              }
              required
            />
          </FormGroup>

          <FormGroup label="Categoria">
            <select
              className="w-full bg-transparent border-b border-zinc-800 py-2 outline-none focus:border-[#c5a059] transition-colors text-sm cursor-pointer appearance-none"
              value={formData.categoria_produto}
              onChange={(e) =>
                setFormData({ ...formData, categoria_produto: e.target.value })
              }
            >
              <option value="ELETROELETRONICOS">Eletroeletrônicos</option>
              <option value="MOVEIS">Móveis</option>
              <option value="MODA">Moda</option>
              <option value="CASA">Casa e Decoração</option>
            </select>
          </FormGroup>

          <div className="grid grid-cols-2 gap-6">
            <NumberInput
              label="Peso (g)"
              value={formData.peso_produto_gramas}
              onChange={(v) =>
                setFormData({ ...formData, peso_produto_gramas: v })
              }
            />
            <NumberInput
              label="Comprimento (cm)"
              value={formData.comprimento_centimetros}
              onChange={(v) =>
                setFormData({ ...formData, comprimento_centimetros: v })
              }
            />
            <NumberInput
              label="Largura (cm)"
              value={formData.largura_centimetros}
              onChange={(v) =>
                setFormData({ ...formData, largura_centimetros: v })
              }
            />
            <NumberInput
              label="Altura (cm)"
              value={formData.altura_centimetros}
              onChange={(v) =>
                setFormData({ ...formData, altura_centimetros: v })
              }
            />
          </div>

          <button
            type="submit"
            className="w-full mt-10 py-4 border border-[#c5a059] text-[#c5a059] uppercase text-xs tracking-[2px] flex items-center justify-center gap-2 hover:bg-[#c5a059] hover:text-black transition-all font-bold group"
          >
            <Save
              size={16}
              className="group-hover:scale-110 transition-transform"
            />
            {editingProduct ? "Atualizar Produto" : "Criar Produto"}
          </button>
        </form>
      </aside>
    </div>
  );
}
