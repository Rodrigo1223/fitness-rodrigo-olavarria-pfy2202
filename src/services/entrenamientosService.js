export async function obtenerEntrenamientos(signal) {
  const response = await fetch('/api/entrenamientos', { signal });
  if (!response.ok) {
    throw new Error('No se pudieron cargar los entrenamientos.');
  }
  return response.json();
}

export async function crearEntrenamiento(nuevoPlan, signal) {
  const response = await fetch('/api/entrenamientos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nuevoPlan),
    signal,
  });
  if (!response.ok) {
    throw new Error('No se pudo registrar el entrenamiento.');
  }
  return response.json();
}