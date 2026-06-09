import React, { useState, useEffect } from 'react';
import ProdutoCard from './components/ProdutoCard';
import FormCadastro from './components/FormCadastro';

const PRODUTOS_MOCK = [
  {
    id: 1,
    nome: "Smartphone Pro Max",
    preco: 5499.00,
    descricao: "Tela de 6.7 polegadas, câmera tripla de 48MP e bateria de longa duração de alta performance.",
    imagem: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 2,
    nome: "Fone Premium Noise Cancelling",
    preco: 899.90,
    descricao: "Isolamento acústico ativo inteligente, microfone de estúdio integrado e até 30 horas de autonomia.",
    imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
  },
  {
    id: 3,
    nome: "Relógio Inteligente Titanium",
    preco: 1299.00,
    descricao: "Monitoramento cardíaco avançado, GPS integrado multiponto e resistência à água até 50 metros.",
    imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  }
];

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const carregarDados = setTimeout(() => {
      setProdutos(PRODUTOS_MOCK);
      setCarregando(false);
    }, 1000);
    return () => clearTimeout(carregarDados);
  }, []);

  const handleAdicionarProduto = (novoProduto) => {
    setProdutos((prev) => [novoProduto, ...prev]);
  };

  // Função para deletar o produto pelo ID
  const handleExcluirProduto = (idParaDeletar) => {
    setProdutos((prev) => prev.filter(produto => produto.id !== idParaDeletar));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-zinc-100 font-sans antialiased">
      <header className="border-b border-purple-950/50 bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-600 p-2.5 rounded-xl shadow-lg shadow-purple-500/30 text-xl">
              🛍️
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
                Tech&Style
              </h1>
              <p className="text-xs text-purple-300 font-medium tracking-wider uppercase">Control Panel & Catalog</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-sm bg-zinc-900/80 px-4 py-2 rounded-full border border-purple-900/30">
            <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse"></span>
            <span className="text-zinc-300 font-medium">{produtos.length} Itens Ativos</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          <div className="lg:col-span-1 lg:sticky lg:top-24">
            <FormCadastro onAdicionarProduto={handleAdicionarProduto} />
          </div>

          <div className="lg:col-span-3">
            {carregando ? (
              <div className="flex flex-col items-center justify-center py-32 space-y-4 bg-zinc-950/30 rounded-2xl border border-zinc-900 backdrop-blur-sm">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
                <p className="text-xs text-purple-400 tracking-widest uppercase font-bold animate-pulse">
                  Sincronizando Catálogo...
                </p>
              </div>
            ) : produtos.length === 0 ? (
              <div className="text-center py-24 bg-zinc-950/40 rounded-2xl border border-zinc-800 border-dashed">
                <p className="text-zinc-500 text-sm">Nenhum produto indexado ao catálogo digital.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {produtos.map((produto) => (
                  <ProdutoCard
                    key={produto.id}
                    id={produto.id}
                    nome={produto.nome}
                    preco={produto.preco}
                    descricao={produto.descricao}
                    imagem={produto.imagem}
                    onExcluir={handleExcluirProduto} // Passa a função para o card
                  />
                ))}
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
}