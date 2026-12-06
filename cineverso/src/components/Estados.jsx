export function Carregando({ texto = "Carregando..." }) {
  return (
    <div className="estado" role="status">
      <div className="spinner" aria-hidden="true" />
      <p>{texto}</p>
    </div>
  );
}

export function MensagemErro({ mensagem }) {
  return (
    <div className="estado estado-erro" role="alert">
      <h2>Ops, algo deu errado</h2>
      <p>{mensagem}</p>
    </div>
  );
}

export function MensagemVazia({ mensagem }) {
  return (
    <div className="estado">
      <h2>Nada por aqui</h2>
      <p>{mensagem}</p>
    </div>
  );
}
