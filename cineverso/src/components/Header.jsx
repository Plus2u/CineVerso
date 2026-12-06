import { Link, NavLink, useNavigate } from "react-router-dom";
import Pesquisa from "./Pesquisa";

export default function Header() {
  const navigate = useNavigate();

  function aoPesquisar(termo) {
    navigate(`/busca?q=${encodeURIComponent(termo)}&page=1`);
  }

  return (
    <header className="header">
      <div className="container header-conteudo">
        <Link to="/" className="logo" aria-label="CineVerso - página inicial">
          <span className="logo-icone">▶</span>
          Cine<span>Verso</span>
        </Link>

        <nav className="nav">
          <NavLink to="/" end>
            Início
          </NavLink>
          <NavLink to="/catalogo">Catálogo</NavLink>
        </nav>

        <Pesquisa aoPesquisar={aoPesquisar} />
      </div>
    </header>
  );
}
