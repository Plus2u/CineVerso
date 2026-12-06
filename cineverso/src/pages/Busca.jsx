import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ListaFilmes from "../components/ListaFilmes";
import Paginacao from "../components/Paginacao";
import { Carregando, MensagemErro, MensagemVazia } from "../components/Estados";
import { buscarFilmes } from "../services/omdb";

const RESULTADOS_POR_PAGINA = 10; // padrão da OMDb

export default function Busca() {
  const [params, setParams] = useSearchParams();
  const termo = params.get("q") || "";
  const pagina = Number(params.get("page")) || 1;

  const [filmes, setFilmes] = useState([]);
  const [total, setTotal] = useState(0);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!termo) {
      setFilmes([]);
      setTotal(0);
      return;
    }

    let cancelado = false;

    async function carregar() {
      setCarregando(true);
      setErro("");
      try {
        const resultado = await buscarFilmes(termo, pagina);
        if (cancelado) return;
        setFilmes(resultado.filmes);
        setTotal(resultado.total);
      } catch (e) {
        if (!cancelado) {
          setErro(e.message);
          setFilmes([]);
        }
      } finally {
        if (!cancelado) setCarregando(false);
      }
    }

    carregar();
    return () => {
      cancelado = true;
    };
  }, [termo, pagina]);

  function mudarPagina(novaPagina) {
    setParams({ q: termo, page: String(novaPagina) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const totalPaginas = Math.ceil(total / RESULTADOS_POR_PAGINA);

  return (
    <div className="container pagina">
      <h1 className="titulo-secao">
        {termo ? `Resultados para "${termo}"` : "Pesquisa"}
      </h1>

      {!termo && (
        <MensagemVazia mensagem="Digite o nome de um filme no campo de busca." />
      )}

      {carregando && <Carregando texto="Buscando filmes..." />}
      {erro && <MensagemErro mensagem={erro} />}

      {termo && !carregando && !erro && filmes.length === 0 && (
        <MensagemVazia
          mensagem={`Nenhum filme encontrado para "${termo}". Tente outro nome.`}
        />
      )}

      {!carregando && filmes.length > 0 && (
        <>
          <p className="total">{total} resultado(s) encontrado(s)</p>
          <ListaFilmes filmes={filmes} />
          <Paginacao
            paginaAtual={pagina}
            totalPaginas={totalPaginas}
            aoMudar={mudarPagina}
          />
        </>
      )}
    </div>
  );
}
