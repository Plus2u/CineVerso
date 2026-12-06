import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Carregando, MensagemErro } from "../components/Estados";
import { buscarDetalhes, temValor } from "../services/omdb";

function Info({ rotulo, valor }) {
  if (!temValor(valor)) return null;
  return (
    <p className="info">
      <strong>{rotulo}:</strong> {valor}
    </p>
  );
}

export default function Detalhes() {
  const { imdbID } = useParams();
  const [filme, setFilme] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      setCarregando(true);
      setErro("");
      setFilme(null);
      try {
        const dados = await buscarDetalhes(imdbID, "full");
        if (!cancelado) setFilme(dados);
      } catch (e) {
        if (!cancelado) setErro(e.message);
      } finally {
        if (!cancelado) setCarregando(false);
      }
    }

    carregar();
    window.scrollTo(0, 0);
    return () => {
      cancelado = true;
    };
  }, [imdbID]);

  return (
    <div className="container pagina">
      <Link to="/catalogo" className="voltar">
        ← Voltar ao catálogo
      </Link>

      {carregando && <Carregando texto="Carregando detalhes..." />}
      {erro && <MensagemErro mensagem={erro} />}

      {filme && (
        <article className="detalhes">
          <div className="detalhes-poster">
            {temValor(filme.Poster) ? (
              <img src={filme.Poster} alt={`Pôster de ${filme.Title}`} />
            ) : (
              <div className="sem-poster">Sem pôster</div>
            )}
          </div>

          <div className="detalhes-texto">
            <h1>{filme.Title}</h1>
            <p className="detalhes-meta">
              {filme.Year}
              {temValor(filme.Runtime) && ` · ${filme.Runtime}`}
              {temValor(filme.Rated) && ` · ${filme.Rated}`}
            </p>

            {temValor(filme.imdbRating) && (
              <p className="nota">
                <span>★ {filme.imdbRating}</span> / 10
                {temValor(filme.imdbVotes) && (
                  <small> · {filme.imdbVotes} avaliações</small>
                )}
              </p>
            )}

            {temValor(filme.Genre) && (
              <div className="generos">
                {filme.Genre.split(", ").map((g) => (
                  <span key={g} className="genero">
                    {g}
                  </span>
                ))}
              </div>
            )}

            <h2>Sinopse</h2>
            <p>{temValor(filme.Plot) ? filme.Plot : "Sinopse indisponível."}</p>

            <Info rotulo="Diretor" valor={filme.Director} />
            <Info rotulo="Elenco principal" valor={filme.Actors} />
            <Info rotulo="Classificação indicativa" valor={filme.Rated} />
            <Info rotulo="Duração" valor={filme.Runtime} />
          </div>
        </article>
      )}
    </div>
  );
}
