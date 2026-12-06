import { useState } from "react";

export default function Pesquisa({ aoPesquisar }) {
  const [termo, setTermo] = useState("");

  function enviar(evento) {
    evento.preventDefault();
    const limpo = termo.trim();
    if (!limpo) return;
    aoPesquisar(limpo);
    setTermo("");
  }

  return (
    <form className="pesquisa" onSubmit={enviar} role="search">
      <input
        type="search"
        placeholder="Buscar filmes pelo nome..."
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
        aria-label="Buscar filmes pelo nome"
      />
      <button type="submit" className="botao">
        Buscar
      </button>
    </form>
  );
}
