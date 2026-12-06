import CardFilme from "./CardFilme";

export default function ListaFilmes({ filmes }) {
  return (
    <div className="lista-filmes">
      {filmes.map((filme) => (
        <CardFilme key={filme.imdbID} filme={filme} />
      ))}
    </div>
  );
}
