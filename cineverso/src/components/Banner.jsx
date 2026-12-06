import { Link } from "react-router-dom";
import { temValor } from "../services/omdb";

export default function Banner({ filme }) {
  const poster = temValor(filme.Poster) ? filme.Poster : null;

  return (
    <section
      className="banner"
      style={poster ? { "--banner-img": `url(${poster})` } : undefined}
    >
      <div className="container banner-conteudo">
        <div className="banner-texto">
          <span className="selo">Filme em destaque</span>
          <h1>{filme.Title}</h1>
          <p className="banner-meta">
            {filme.Year}
            {temValor(filme.Genre) && ` · ${filme.Genre}`}
            {temValor(filme.imdbRating) && ` · ★ ${filme.imdbRating}`}
          </p>
          {temValor(filme.Plot) && <p className="banner-sinopse">{filme.Plot}</p>}
          <Link to={`/filme/${filme.imdbID}`} className="botao">
            Ver detalhes
          </Link>
        </div>

        {poster && (
          <img
            className="banner-poster"
            src={poster}
            alt={`Pôster de ${filme.Title}`}
          />
        )}
      </div>
    </section>
  );
}
