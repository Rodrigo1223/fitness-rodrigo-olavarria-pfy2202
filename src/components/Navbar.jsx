import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        Fitness Tracker — Rodrigo Olavarría
      </Link>
      <nav aria-label="Navegación principal">
        <Link to="/">Planes de Entrenamiento</Link>
      </nav>
    </header>
  );
}