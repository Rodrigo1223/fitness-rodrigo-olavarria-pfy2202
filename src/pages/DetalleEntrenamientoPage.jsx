import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';
import { Link, useParams } from 'react-router-dom';

export const GET_DETALLE_ENTRENAMIENTO = gql`
  query GetDetalleEntrenamiento($id: ID!) {
    detalleEntrenamiento(id: $id) {
      id
      titulo
      caloriasQuemadas
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`;

export function DetalleEntrenamientoPage() {
  const { id } = useParams();
  const { data, loading, error, refetch } = useQuery(GET_DETALLE_ENTRENAMIENTO, {
    variables: { id },
  });

  return (
    <main className="contenedor">
      <Link to="/">← Volver al listado</Link>

      {loading && <p>Cargando detalle de ejercicios...</p>}

      {error && (
        <div role="alert" className="estado-error">
          <p>No se pudo obtener el detalle del entrenamiento.</p>
          <button type="button" onClick={() => refetch()}>
            Reintentar
          </button>
        </div>
      )}

      {data?.detalleEntrenamiento && (
        <section className="detalle-card">
          <h1>{data.detalleEntrenamiento.titulo}</h1>
          <p>Calorías quemadas estimadas: {data.detalleEntrenamiento.caloriasQuemadas} kcal</p>
          <h2>Ejercicios específicos</h2>
          <ul>
            {data.detalleEntrenamiento.ejercicios.map((ej) => (
              <li key={ej.nombre}>
                <strong>{ej.nombre}</strong> — {ej.series} series × {ej.repeticiones} repeticiones
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}