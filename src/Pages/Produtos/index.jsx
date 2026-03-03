import { useEffect, useState } from "react";
import { api } from "../../Services/api";
import { FormProduto } from "./FormProduto";
import Swal from "sweetalert2";

export function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [vendas, setVendas] = useState([]);

  function carregarDados() {
    api.get("/produtos").then((res) => setProdutos(res.data));
    api.get("/vendas").then((res) => setVendas(res.data));
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function excluirProduto(id, nome) {
    const jaVendido = vendas.some((v) => v.produtoNome === nome);

    // 🚫 Se já foi vendido
    if (jaVendido) {
      await Swal.fire({
        title: "Não permitido!",
        text: "Este produto possui vendas registradas.",
        icon: "error",
        confirmButtonColor: "#15803d",
      });
      return;
    }

    // ⚠ Confirmação
    const result = await Swal.fire({
      title: "Tem certeza?",
      text: `Deseja realmente excluir o produto ${nome}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, excluir",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#15803d",
      cancelButtonColor: "#d33",
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/produtos/${id}`);

        await Swal.fire({
          title: "Excluído!",
          text: "Produto removido com sucesso.",
          icon: "success",
          confirmButtonColor: "#15803d",
        });

        carregarDados();
      } catch (error) {
        Swal.fire({
          title: "Erro!",
          text: "Erro ao excluir produto.",
          icon: "error",
          confirmButtonColor: "#15803d",
        });
      }
    }
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-green-800 mb-8">
        Gestão de Estoque
      </h1>

      <FormProduto onProdutoCadastrado={carregarDados} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {produtos.map((p) => (
          <div
            key={p.id}
            className={`p-6 border rounded-2xl shadow-sm relative group transition-all
              ${
                p.estoque === 0
                  ? "bg-red-50 border-red-300"
                  : p.estoque <= 5
                  ? "bg-yellow-50 border-yellow-300"
                  : "bg-white border-gray-200"
              }`}
          >
            {/* BOTÃO EXCLUIR */}
            <button
              onClick={() => excluirProduto(p.id, p.nome)}
              className="absolute top-2 right-2 text-red-500 hover:text-red-700 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity"
            >
              Excluir
            </button>

            <h3 className="font-bold text-xl text-gray-800">{p.nome}</h3>

            <p className="text-2xl font-black text-green-700 mb-4">
              R$ {p.preco?.toFixed(2)}
            </p>

            <div className="bg-gray-50 p-3 rounded-lg flex justify-between">
              <span className="text-xs font-bold text-gray-400 uppercase">
                Estoque
              </span>
              <span className="font-black text-gray-700">
                {p.estoque} un
              </span>
            </div>

            {/* ALERTAS DE ESTOQUE */}
            {p.estoque === 0 && (
              <p className="mt-3 text-red-600 font-bold text-sm">
                ❌ Produto esgotado
              </p>
            )}

            {p.estoque > 0 && p.estoque <= 5 && (
              <p className="mt-3 text-yellow-700 font-bold text-sm">
                ⚠ Estoque baixo
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}