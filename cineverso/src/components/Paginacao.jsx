export default function Paginacao({ paginaAtual, totalPaginas, aoMudar }) {
  if (totalPaginas <= 1) return null;

  return (
    <nav className="paginacao" aria-label="Páginas de resultados">
      <button
        type="button"
        className="botao botao-secundario"
        onClick={() => aoMudar(paginaAtual - 1)}
        disabled={paginaAtual <= 1}
      >
        ← Anterior
      </button>
      <span>
        Página {paginaAtual} de {totalPaginas}
      </span>
      <button
        type="button"
        className="botao botao-secundario"
        onClick={() => aoMudar(paginaAtual + 1)}
        disabled={paginaAtual >= totalPaginas}
      >
        Próxima →
      </button>
    </nav>
  );
}
