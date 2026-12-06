import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Busca from "./pages/Busca";
import Detalhes from "./pages/Detalhes";

function NaoEncontrada() {
  return (
    <div className="container pagina estado">
      <h1>Página não encontrada</h1>
      <p>O endereço que você acessou não existe.</p>
      <Link to="/" className="botao">
        Voltar ao início
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/busca" element={<Busca />} />
          <Route path="/filme/:imdbID" element={<Detalhes />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
