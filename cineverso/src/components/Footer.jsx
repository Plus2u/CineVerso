export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} CineVerso (React)· {" "}
          <a href="https://www.omdbapi.com/" target="_blank" rel="noreferrer">
            OMDb API
          </a>
        </p>
      </div>
    </footer>
  );
}
