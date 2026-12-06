import { useEffect, useState } from "react";
import Categorias from "../components/Categorias";
import ListaFilmes from "../components/ListaFilmes";
import { Carregando, MensagemErro, MensagemVazia } from "../components/Estados";
import { buscarFilmes, buscarDetalhes } from "../services/omdb";
import { PESQUISAS, FILMES_POR_PESQUISA, CATEGORIAS } from "../config/api";

export default function Catalogo() {
  const [filmes, setFilmes] = useState([]);
  const [categoria, setCategoria] = useState("Todos");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      setCarregando(true);
      setErro("");
      try {
        // 1) Pesquisa cada termo predefinido.
        const resultados = await Promise.all(
          PESQUISAS.map((termo) => buscarFilmes(termo))
        );

        // 2) Junta os primeiros filmes de cada pesquisa, sem repetir IDs.
        const ids = [];
        resultados.forEach(({ filmes: lista }) => {
          lista.slice(0, FILMES_POR_PESQUISA).forEach((f) => {
            if (!ids.includes(f.imdbID)) ids.push(f.imdbID);
          });
        });

        // 3) Busca os detalhes (gênero e nota não vêm na pesquisa).
        const detalhes = await Promise.all(ids.map((id) => buscarDetalhes(id)));
        if (!cancelado) setFilmes(detalhes);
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

  const filmesFiltrados =
    categoria === "Todos"
      ? filmes
      : filmes.filter((f) => f.Genre && f.Genre.includes(categoria));

  return (
    <div className="container pagina">
      <h1 className="titulo-secao">Catálogo</h1>

      <Categorias
        categorias={CATEGORIAS}
        ativa={categoria}
        aoSelecionar={setCategoria}
      />

      {carregando && <Carregando texto="Carregando catálogo..." />}
      {erro && <MensagemErro mensagem={erro} />}

      {!carregando && !erro && filmesFiltrados.length === 0 && (
        <MensagemVazia mensagem="Nenhum filme deste gênero no catálogo." />
      )}

      {!carregando && !erro && filmesFiltrados.length > 0 && (
        <ListaFilmes filmes={filmesFiltrados} />
      )}
    </div>
  );
}
