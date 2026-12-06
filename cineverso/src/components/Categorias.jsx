export default function Categorias({ categorias, ativa, aoSelecionar }) {
  return (
    <div className="categorias" role="tablist" aria-label="Gêneros">
      {categorias.map((cat) => (
        <button
          key={cat.valor}
          type="button"
          role="tab"
          aria-selected={ativa === cat.valor}
          className={`categoria ${ativa === cat.valor ? "ativa" : ""}`}
          onClick={() => aoSelecionar(cat.valor)}
        >
          {cat.rotulo}
        </button>
      ))}
    </div>
  );
}
