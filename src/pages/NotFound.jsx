import { Link } from "react-router-dom";
import "../styles/App.css";

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="header__brand">
        CountryPeek
      </Link>

      <nav className="header__nav">
        <Link to="/">Home</Link>
        <Link to="/favourites">Favourites</Link>
      </nav>
    </header>
  );
}