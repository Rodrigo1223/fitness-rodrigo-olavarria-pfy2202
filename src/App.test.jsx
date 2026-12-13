import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ApolloProvider } from '@apollo/client/react';
import { http, HttpResponse } from 'msw';
import { server } from './mocks/server';
import { apolloClient } from './services/apolloClient';
import { App } from './App';

function renderApp() {
  return render(
    <ApolloProvider client={apolloClient}>
      <App />
    </ApolloProvider>
  );
}

describe('Fitness Tracker - Pruebas Unitarias e Integración', () => {
  beforeEach(() => {
    window.location.hash = '#/';
  });

  afterEach(async () => {
    await apolloClient.clearStore();
    window.location.hash = '#/';
  });

  test('lista entrenamientos desde API REST mock con título, duración y categoría', async () => {
    renderApp();
    expect(await screen.findByText('Fuerza Tren Superior')).toBeInTheDocument();
    expect(screen.getByText(/50 min/i)).toBeInTheDocument();
    expect(screen.getAllByText('Fuerza').length).toBeGreaterThan(0);
  });

  test('filtra entrenamientos por categoría y muestra estado vacío recuperable', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Fuerza Tren Superior');

    await user.click(screen.getByRole('button', { name: 'Cardio' }));
    expect(screen.getByText('Cardio Resistencia 5K')).toBeInTheDocument();
    expect(screen.queryByText('Fuerza Tren Superior')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Movilidad' }));
    expect(
      await screen.findByText(/no hay entrenamientos para la categoría seleccionada/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /ver todos los planes/i }));
    expect(await screen.findByText('Fuerza Tren Superior')).toBeInTheDocument();
  });

  test('registra un nuevo plan de entrenamiento y lo muestra en el listado y su detalle', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Fuerza Tren Superior');

    await user.type(screen.getByLabelText(/título del entrenamiento/i), 'Yoga Restaurativo');
    await user.clear(screen.getByLabelText(/duración \(minutos\)/i));
    await user.type(screen.getByLabelText(/duración \(minutos\)/i), '45');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Categoría' }), 'Movilidad');
    await user.click(screen.getByRole('button', { name: /guardar entrenamiento/i }));

    expect(await screen.findByText('Yoga Restaurativo')).toBeInTheDocument();
    expect(screen.getByText(/45 min/i)).toBeInTheDocument();

    const enlaces = screen.getAllByRole('link', { name: /ver detalle/i });
    await user.click(enlaces[enlaces.length - 1]);
    expect(await screen.findByText(/360 kcal/i)).toBeInTheDocument();
  });

  test('valida campos vacíos en el formulario de registro', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Fuerza Tren Superior');

    await user.click(screen.getByRole('button', { name: /guardar entrenamiento/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      /ingresa un título y una duración mayor a 0/i
    );
  });

  test('muestra error cuando falla el registro POST en la API REST', async () => {
    server.use(
      http.post('/api/entrenamientos', () => {
        return HttpResponse.json({ message: 'Error al crear' }, { status: 500 });
      })
    );

    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Fuerza Tren Superior');

    await user.type(screen.getByLabelText(/título del entrenamiento/i), 'Plan Fallido');
    await user.click(screen.getByRole('button', { name: /guardar entrenamiento/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no se pudo registrar el entrenamiento/i
    );
  });

  test('navega al detalle individual y carga ejercicios, repeticiones y calorías vía GraphQL mock', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Fuerza Tren Superior');

    const enlacesDetalle = screen.getAllByRole('link', { name: /ver detalle/i });
    await user.click(enlacesDetalle[0]);

    expect(await screen.findByText(/420 kcal/i)).toBeInTheDocument();
    expect(screen.getByText(/press banca con mancuernas/i)).toBeInTheDocument();
    expect(screen.getByText(/10-12 repeticiones/i)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /volver al listado/i }));
    expect(await screen.findByText('Seguimiento de Entrenamientos')).toBeInTheDocument();
  });

  test('muestra detalle por defecto cuando se consulta un ID sin ficha específica en GraphQL', async () => {
    window.location.hash = '#/entrenamientos/999';
    renderApp();

    expect(await screen.findByText('Plan de Entrenamiento')).toBeInTheDocument();
    expect(screen.getByText(/300 kcal/i)).toBeInTheDocument();
    expect(screen.getByText(/sentadilla libre/i)).toBeInTheDocument();
  });

  test('muestra error y permite reintentar cuando falla la API REST', async () => {
    server.use(
      http.get('/api/entrenamientos', () => {
        return HttpResponse.json({ message: 'Error servidor' }, { status: 500 });
      })
    );

    const user = userEvent.setup();
    renderApp();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no se pudieron cargar los entrenamientos/i
    );

    server.resetHandlers();
    await user.click(screen.getByRole('button', { name: /reintentar/i }));

    await waitFor(() => {
      expect(screen.getByText('Fuerza Tren Superior')).toBeInTheDocument();
    });
  });

  test('muestra mensaje de error y reintenta en el detalle cuando falla GraphQL', async () => {
    server.use(
      http.post('/graphql', () => {
        return HttpResponse.json({
          errors: [{ message: 'Fallo GraphQL' }],
        });
      })
    );

    const user = userEvent.setup();
    renderApp();
    await screen.findByText('Fuerza Tren Superior');

    const enlacesDetalle = screen.getAllByRole('link', { name: /ver detalle/i });
    await user.click(enlacesDetalle[0]);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /no se pudo obtener el detalle del entrenamiento/i
    );

    server.resetHandlers();
    await user.click(screen.getByRole('button', { name: /reintentar/i }));

    expect(await screen.findByText(/420 kcal/i)).toBeInTheDocument();
  });
});