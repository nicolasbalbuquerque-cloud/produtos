import React from 'react';

export default function ProdutoCard({ id, nome, preco, descricao, imagem, onExcluir }) {
  
  const obterImagemTratada = (nomeProduto) => {
    const txt = nomeProduto ? nomeProduto.toLowerCase().trim() : '';
    
    // BANCO DE IMAGENS COM IDS IMUTÁVEIS (Não mudam nunca no Unsplash)
    if (txt.includes('estante') || txt.includes('prateleira')) {
      return "https://images.unsplash.com/photo-1594620302200-9a7b2244a15d?w=600&auto=format&fit=crop&q=80";
    }
    if (txt.includes('piano') || txt.includes('teclado musical')) {
      return "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=600&auto=format&fit=crop&q=80";
    }
    if (txt.includes('fone') || txt.includes('headphone')) {
      return "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80";
    }
    if (txt.includes('celular') || txt.includes('smartphone') || txt.includes('iphone')) {
      return "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80";
    }
    if (txt.includes('relogio') || txt.includes('watch')) {
      return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80";
    }
    if (txt.includes('teclado')) {
      return "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80";
    }
    if (txt.includes('cadeira') || txt.includes('gamer')) {
      return "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=600&auto=format&fit=crop&q=80";
    }
    if (txt.includes('mouse')) {
      return "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80";
    }
    if (txt.includes('copo') || txt.includes('caneca') || txt.includes('garrafa')) {
      return "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80";
    }

    // Fallback caso seja um produto não listado (Imagem neutra de tecnologia elegante)
    return "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&auto=format&fit=crop&q=80";
  };

  // ATUALIZADO: Aceita links externos (http) e uploads locais do usuário (data:image)
  const imgUrl = (imagem && (imagem.startsWith('http') || imagem.startsWith('data:image'))) 
    ? imagem 
    : obterImagemTratada(nome);

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-purple-900/40 bg-black shadow-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-500 hover:shadow-purple-500/10 backdrop-blur-sm">
      
      <div>
        {/* Container da Imagem */}
        <div className="relative h-48 w-full overflow-hidden bg-zinc-950">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 z-10"></div>
          
          <img 
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" 
            src={imgUrl} 
            alt={nome} 
            onError={(e) => { 
              // Se o arquivo ou link falhar, joga a imagem do dicionário correspondente
              e.target.src = obterImagemTratada(nome); 
            }} 
          />

          {/* Botão Excluir (Lixeira) no topo esquerdo */}
          <button 
            onClick={() => onExcluir(id)}
            className="absolute top-3 left-3 z-30 inline-flex items-center justify-center rounded-lg bg-red-950/80 p-2 text-xs font-bold text-red-400 border border-red-800/40 opacity-0 group-hover:opacity-100 backdrop-blur-sm transition-all duration-200 hover:bg-red-600 hover:text-white"
            title="Excluir Produto"
          >
            🗑️
          </button>

          <span className="absolute top-3 right-3 z-20 inline-flex items-center rounded-lg bg-zinc-900/90 px-2.5 py-1 text-xs font-bold text-purple-400 border border-purple-800/50 backdrop-blur-sm">
            ⚡ Ativo
          </span>
        </div>

        {/* Informações do Produto */}
        <div className="p-5 space-y-2">
          <h3 className="text-base font-bold text-zinc-100 tracking-tight group-hover:text-purple-400 transition-colors line-clamp-1">
            {nome}
          </h3>
          <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2 min-h-[2rem]">
            {descricao}
          </p>
        </div>
      </div>

      {/* Rodapé do Card */}
      <div className="p-5 pt-0 mt-auto">
        <div className="h-px bg-gradient-to-r from-transparent via-purple-950 to-transparent mb-4"></div>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Valor</span>
            <span className="text-lg font-black text-white tracking-tight">
              R$ {parseFloat(preco).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <button className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-xs font-bold text-white rounded-xl group bg-gradient-to-br from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 focus:ring-2 focus:outline-none focus:ring-purple-800 transition-all shadow-lg shadow-purple-600/20">
            <span className="relative px-3 py-2 transition-all ease-in duration-75 bg-zinc-950 rounded-xl group-hover:bg-opacity-0 w-full">
              Ver Detalhes
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}