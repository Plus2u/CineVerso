import { Link } from "react-router-dom";
import { temValor } from "../services/omdb";

export default function CardFilme({ filme }) {
  const poster = temValor(filme.Poster) ? filme.Poster : null;
  const nota = temValor(filme.imdbRating) ? filme.imdbRating : null;

  return (
    <Link to={`/filme/${filme.imdbID}`} className="card">
      <div className="card-poster">
        {poster ? (
          <img src={poster} alt={`Pôster de ${filme.Title}`} loading="lazy" />
        ) : (
          <div className="sem-poster">Sem pôster</div>
        )}
        {nota && <span className="card-nota">★ {nota}</span>}
      </div>
      <div className="card-info">
        <h3>{filme.Title}</h3>
        <p>{filme.Year}</p>
      </div>
    </Link>
  );
}
