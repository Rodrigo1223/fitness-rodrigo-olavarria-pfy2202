import { useState, useEffect, useCallback } from 'react';
import { obtenerEntrenamientos, crearEntrenamiento } from '../services/entrenamientosService';

export function useEntrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    obtenerEntrenamientos(controller.signal)
      .then((data) => {
        setEntrenamientos(data);
        setError('');
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => {
        setCargando(false);
      });
    return () => controller.abort();
  }, []);

  const recargar = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      const data = await obtenerEntrenamientos();
      setEntrenamientos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }, []);

  const registrar = async (plan) => {
    setGuardando(true);
    setError('');
    try {
      const creado = await crearEntrenamiento(plan);
      setEntrenamientos((prev) => [...prev, creado]);
      return creado;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setGuardando(false);
    }
  };

  return { entrenamientos, cargando, error, guardando, recargar, registrar };
}