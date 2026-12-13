import { Link } from 'react-router-dom';

export function EntrenamientoCard({ entrenamiento }) {
  return (
    <article className="tarjeta-entrenamiento" data-testid={`entrenamiento-${entrenamiento.id}`}>
      <span className="badge">{entrenamiento.categoria}</span>
      <h3>{entrenamiento.titulo}</h3>
      <p>Duración: {entrenamiento.duracionMin} min</p>
      <Link to={`/entrenamientos/${entrenamiento.id}`}>Ver detalle</Link>
    </article>
  );
}