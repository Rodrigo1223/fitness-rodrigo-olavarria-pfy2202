import { renderHook, waitFor, act } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { useEntrenamientos } from './useEntrenamientos';

describe('useEntrenamientos hook', () => {
  test('carga entrenamientos, registra uno nuevo y soporta recarga y desmontaje', async () => {
    const { result, unmount } = renderHook(() => useEntrenamientos());
    await waitFor(() => expect(result.current.entrenamientos.length).toBeGreaterThan(0));

    await act(async () => {
      const creado = await result.current.registrar({
        titulo: 'Full Body Express',
        duracionMin: 25,
        categoria: 'HIIT',
      });
      expect(creado.titulo).toBe('Full Body Express');
    });

    await act(async () => {
      await result.current.recargar();
    });
    expect(result.current.error).toBe('');
    unmount();
  });

  test('desmonta durante carga inicial sin romper el hook', () => {
    const { unmount } = renderHook(() => useEntrenamientos());
    unmount();
  });

  test('maneja errores en recarga y registro cuando falla la API REST', async () => {
    const { result } = renderHook(() => useEntrenamientos());
    await waitFor(() => expect(result.current.entrenamientos.length).toBeGreaterThan(0));

    server.use(
      http.get('/api/entrenamientos', () => HttpResponse.json({ message: 'Fallo GET' }, { status: 500 })),
      http.post('/api/entrenamientos', () => HttpResponse.json({ message: 'Fallo POST' }, { status: 500 }))
    );

    await act(async () => {
      await result.current.recargar();
    });
    expect(result.current.error).toMatch(/no se pudieron cargar/i);

    await act(async () => {
      const fallo = await result.current.registrar({ titulo: 'Plan Error', duracionMin: 20, categoria: 'Cardio' });
      expect(fallo).toBeNull();
    });
    expect(result.current.error).toMatch(/no se pudo registrar/i);
  });
});