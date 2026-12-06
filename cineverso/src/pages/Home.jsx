import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Banner from "../components/Banner";
import ListaFilmes from "../components/ListaFilmes";
import { Carregando, MensagemErro } from "../components/Estados";
import { buscarDetalhes } from "../services/omdb";
import { ID_DESTAQUE, IDS_RECOMENDADOS } from "../config/api";

export default function Home() {
  const [destaque, setDestaque] = useState(null);
  const [recomendados, setRecomendados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      setCarregando(true);
      setErro("");
      try {
        const [filmeDestaque, ...lista] = await Promise.all([
          buscarDetalhes(ID_DESTAQUE),
          ...IDS_RECOMENDADOS.map((id) => buscarDetalhes(id)),
        ]);
        if (cancelado) return;
        setDestaque(filmeDestaque);
        setRecomendados(lista);
      } catch (e) {
        if (!cancelado) setErro(e.message);
      } finally {
        if (!cancelado) setCarregando(false);
      }
    }

    carregar();
    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <>
      {carregando && <Carregando texto="Carregando destaques..." />}
      {erro && (
        <div className="container pagina">
          <MensagemErro mensagem={erro} />
        </div>
      )}

      {destaque && <Banner filme={destaque} />}

      <section className="container apresentacao">
        <h2>Bem-vindo ao CineVerso</h2>
        <p>
          Sua plataforma para descobrir filmes: explore o catálogo por gênero,
          pesquise pelo nome e veja sinopse, elenco, direção e notas do IMDb de
          cada título.
        </p>
        <Link to="/catalogo" className="botao">
          Acessar catálogo
        </Link>
      </section>

      {recomendados.length > 0 && (
        <section className="container pagina">
          <h2 className="titulo-secao">Filmes recomendados</h2>
          <ListaFilmes filmes={recomendados} />
        </section>
      )}
    </>
  );
}
