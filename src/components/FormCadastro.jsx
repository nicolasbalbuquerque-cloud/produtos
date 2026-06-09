import React, { useState, useRef } from 'react';

export default function FormCadastro({ onAdicionarProduto }) {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagemBase64, setImagemBase64] = useState('');
  const [nomeArquivo, setNomeArquivo] = useState('');
  
  const fileInputRef = useRef(null);

  // Função para converter o arquivo físico em String Base64
  const handleFileChange = (e) => {
    const arquivo = e.target.files[0];
    
    if (arquivo) {
      // Validação rápida de formato
      if (!arquivo.type.startsWith('image/')) {
        alert("Por favor, selecione apenas arquivos de imagem (JPG ou PNG)!");
        return;
      }

      setNomeArquivo(arquivo.name);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagemBase64(reader.result); // Guarda a imagem convertida na memória
      };
      reader.readAsDataURL(arquivo);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!nome || !preco || !descricao) {
      alert("Por favor, preencha todos os campos obrigatórios!");
      return;
    }

    const novoProduto = {
      id: Date.now(),
      nome,
      preco: parseFloat(preco),
      descricao,
      imagem: imagemBase64 // Envia a string Base64 ou vazio para o fallback
    };

    onAdicionarProduto(novoProduto);

    // Limpa o formulário
    setNome('');
    setPreco('');
    setDescricao('');
    setImagemBase64('');
    setNomeArquivo('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const inputStyle = "mt-1 block w-full rounded-xl bg-slate-950/60 border border-slate-800 px-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:outline-none transition-all shadow-inner";

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-900/50 border border-purple-950/20 p-6 rounded-2xl shadow-xl backdrop-blur-md space-y-4">
      <div>
        <h2 className="text-lg font-bold text-white tracking-tight">Inserir Produto</h2>
        <p className="text-xs text-zinc-400">Alimente o catálogo em tempo real</p>
      </div>

      <div className="h-px bg-purple-950/30 my-2"></div>
      
      <div>
        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">Nome do Produto *</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className={inputStyle}
          placeholder="Ex: Teclado Mecânico RGB"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">Preço (R$) *</label>
        <input
          type="number"
          step="0.01"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          className={inputStyle}
          placeholder="0,00"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider">Descrição Detalhada *</label>
        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          rows="3"
          className={inputStyle}
          placeholder="Destaque as principais características..."
          required
        />
      </div>

      {/* ÁREA DE UPLOAD DESIGN PREMIUM */}
      <div>
        <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Foto do Produto (JPG / PNG)</label>
        <div 
          onClick={() => fileInputRef.current.click()}
          className={`mt-1 flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-4 cursor-pointer transition-all duration-200 ${
            imagemBase64 
              ? 'border-purple-500 bg-purple-950/10' 
              : 'border-zinc-800 hover:border-purple-500/50 bg-slate-950/40'
          }`}
        >
          <input 
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/png, image/jpeg, image/jpg"
            className="hidden"
          />
          
          {imagemBase64 ? (
            <div className="flex flex-col items-center space-y-2">
              <div className="h-14 w-14 rounded-lg overflow-hidden border border-purple-500/30">
                <img src={imagemBase64} alt="Preview" className="h-full w-full object-cover" />
              </div>
              <span className="text-xs text-purple-400 font-medium line-clamp-1 max-w-[180px]">
                {nomeArquivo || "Imagem carregada!"}
              </span>
              <span className="text-[10px] text-zinc-500">Clique para alterar</span>
            </div>
          ) : (
            <div className="text-center space-y-1">
              <span className="text-xl">📷</span>
              <p className="text-xs font-medium text-zinc-300">Clique para selecionar foto</p>
              <p className="text-[10px] text-zinc-500">Suporta JPG, JPEG ou PNG</p>
            </div>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-2 relative inline-flex items-center justify-center p-3 font-bold text-white rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-lg shadow-purple-600/20 active:scale-[0.98] transition-all text-sm"
      >
        Publicar no Catálogo
      </button>
    </form>
  );
}