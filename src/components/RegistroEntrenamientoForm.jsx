import { useState } from 'react';

export function RegistroEntrenamientoForm({ onRegistrar, guardando }) {
  const [titulo, setTitulo] = useState('');
  const [duracionMin, setDuracionMin] = useState('40');
  const [categoria, setCategoria] = useState('Fuerza');
  const [validacionError, setValidacionError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titulo.trim() || Number(duracionMin) <= 0) {
      setValidacionError('Ingresa un título y una duración mayor a 0 minutos.');
      return;
    }
    setValidacionError('');
    const ok = await onRegistrar({
      titulo: titulo.trim(),
      duracionMin: Number(duracionMin),
      categoria,
    });
    if (ok) {
      setTitulo('');
      setDuracionMin('40');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="registro-form" aria-label="Registrar entrenamiento">
      <h2>Registrar nuevo plan</h2>
      <div className="campo">
        <label htmlFor="titulo-plan">Título del entrenamiento</label>
        <input
          id="titulo-plan"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ej: Piernas y Glúteos"
        />
      </div>
      <div className="campo">
        <label htmlFor="duracion-plan">Duración (minutos)</label>
        <input
          id="duracion-plan"
          type="number"
          min="1"
          value={duracionMin}
          onChange={(e) => setDuracionMin(e.target.value)}
        />
      </div>
      <div className="campo">
        <label htmlFor="categoria-plan">Categoría</label>
        <select
          id="categoria-plan"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="Fuerza">Fuerza</option>
          <option value="Cardio">Cardio</option>
          <option value="HIIT">HIIT</option>
          <option value="Movilidad">Movilidad</option>
        </select>
      </div>
      {validacionError && <p role="alert">{validacionError}</p>}
      <button type="submit" disabled={guardando}>
        {guardando ? 'Guardando...' : 'Guardar entrenamiento'}
      </button>
    </form>
  );
}