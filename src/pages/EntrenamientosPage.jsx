import { useState } from 'react';
import { useEntrenamientos } from '../hooks/useEntrenamientos';
import { EntrenamientoCard } from '../components/EntrenamientoCard';
import { RegistroEntrenamientoForm } from '../components/RegistroEntrenamientoForm';

const CATEGORIAS = ['Todas', 'Fuerza', 'Cardio', 'HIIT', 'Movilidad'];

export function EntrenamientosPage() {
  const { entrenamientos, cargando, error, guardando, recargar, registrar } = useEntrenamientos();
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  const visibles =
    categoriaActiva === 'Todas'
      ? entrenamientos
      : entrenamientos.filter((item) => item.categoria === categoriaActiva);

  return (
    <main className="contenedor">
      <h1>Seguimiento de Entrenamientos</h1>
      <RegistroEntrenamientoForm onRegistrar={registrar} guardando={guardando} />

      <section aria-label="Filtro por categoría" className="filtros">
        {CATEGORIAS.map((cat) => (
          <button
            key={cat}
            type="button"
            className={categoriaActiva === cat ? 'activo' : ''}
            onClick={() => setCategoriaActiva(cat)}
          >
            {cat}
          </button>
        ))}
      </section>

      {cargando && <p>Cargando entrenamientos...</p>}

      {error && (
        <div role="alert" className="estado-error">
          <p>{error}</p>
          <button type="button" onClick={recargar}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && visibles.length === 0 && (
        <div className="estado-vacio">
          <p>No hay entrenamientos para la categoría seleccionada.</p>
          <button type="button" onClick={() => setCategoriaActiva('Todas')}>
            Ver todos los planes
          </button>
        </div>
      )}

      {!cargando && !error && visibles.length > 0 && (
        <section className="grilla-entrenamientos" aria-label="Listado de entrenamientos">
          {visibles.map((item) => (
            <EntrenamientoCard key={item.id} entrenamiento={item} />
          ))}
        </section>
      )}
    </main>
  );
}