import { API_KEY, BASE_URL } from "../config/api";

// Cache simples em memória para não repetir requisições de detalhes.
const cacheDetalhes = new Map();

async function requisitar(params) {
  if (!API_KEY || API_KEY === "SUA_CHAVE") {
    throw new Error(
      "Configure sua API Key da OMDb no arquivo src/config/api.js."
    );
  }

  const url = new URL(BASE_URL);
  url.search = new URLSearchParams({ apikey: API_KEY, ...params }).toString();

  let resposta;
  try {
    resposta = await fetch(url);
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique sua internet.");
  }

  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status} ao consultar a API.`);
  }

  return resposta.json();
}

// Pesquisa filmes pelo nome (parâmetro "s"). Retorna { filmes, total }.
export async function buscarFilmes(termo, pagina = 1) {
  const dados = await requisitar({ s: termo, type: "movie", page: pagina });

  if (dados.Response === "False") {
    if (dados.Error === "Movie not found!") {
      return { filmes: [], total: 0 };
    }
    throw new Error(traduzirErro(dados.Error));
  }

  return {
    filmes: dados.Search,
    total: Number(dados.totalResults) || dados.Search.length,
  };
}

// Consulta os detalhes de um filme pelo IMDb ID (parâmetro "i").
export async function buscarDetalhes(imdbID, plot = "short") {
  const chave = `${imdbID}-${plot}`;
  if (cacheDetalhes.has(chave)) return cacheDetalhes.get(chave);

  const dados = await requisitar({ i: imdbID, plot });

  if (dados.Response === "False") {
    throw new Error(traduzirErro(dados.Error));
  }

  cacheDetalhes.set(chave, dados);
  return dados;
}

function traduzirErro(mensagem = "") {
  if (mensagem.includes("Invalid API key")) {
    return "API Key inválida. Confira se você ativou a chave pelo e-mail.";
  }
  if (mensagem.includes("Request limit reached")) {
    return "Limite diário de requisições da API atingido. Tente amanhã.";
  }
  if (mensagem.includes("Incorrect IMDb ID")) {
    return "Filme não encontrado: o ID informado é inválido.";
  }
  if (mensagem.includes("Too many results")) {
    return "Muitos resultados. Digite um termo de pesquisa mais específico.";
  }
  return mensagem || "Erro desconhecido ao consultar a API.";
}

// Utilitário: a OMDb devolve "N/A" quando um dado não existe.
export function temValor(valor) {
  return valor && valor !== "N/A";
}
