import { http, HttpResponse } from 'msw';

const inicialEntrenamientos = [
  {
    id: '1',
    titulo: 'Fuerza Tren Superior',
    duracionMin: 50,
    categoria: 'Fuerza',
  },
  {
    id: '2',
    titulo: 'Cardio Resistencia 5K',
    duracionMin: 35,
    categoria: 'Cardio',
  },
  {
    id: '3',
    titulo: 'Circuito Metabólico HIIT',
    duracionMin: 30,
    categoria: 'HIIT',
  },
];

const inicialDetalles = {
  '1': {
    id: '1',
    titulo: 'Fuerza Tren Superior',
    caloriasQuemadas: 420,
    ejercicios: [
      { nombre: 'Press banca con mancuernas', series: 4, repeticiones: '10-12' },
      { nombre: 'Remo con barra', series: 4, repeticiones: '10' },
      { nombre: 'Press militar', series: 3, repeticiones: '12' },
    ],
  },
  '2': {
    id: '2',
    titulo: 'Cardio Resistencia 5K',
    caloriasQuemadas: 360,
    ejercicios: [
      { nombre: 'Trote continuo ritmo base', series: 1, repeticiones: '25 min' },
      { nombre: 'Aceleraciones progresivas', series: 5, repeticiones: '1 min' },
    ],
  },
  '3': {
    id: '3',
    titulo: 'Circuito Metabólico HIIT',
    caloriasQuemadas: 490,
    ejercicios: [
      { nombre: 'Burpees con salto', series: 5, repeticiones: '40 seg' },
      { nombre: 'Kettlebell swings', series: 4, repeticiones: '15' },
    ],
  },
};

function clonarDetalles(origen) {
  const copia = {};
  Object.keys(origen).forEach((clave) => {
    copia[clave] = {
      ...origen[clave],
      ejercicios: origen[clave].ejercicios.map((ej) => ({ ...ej })),
    };
  });
  return copia;
}

let entrenamientosData = inicialEntrenamientos.map((item) => ({ ...item }));
let detallesPorId = clonarDetalles(inicialDetalles);

export function resetEntrenamientosMock() {
  entrenamientosData = inicialEntrenamientos.map((item) => ({ ...item }));
  detallesPorId = clonarDetalles(inicialDetalles);
}

export const handlers = [
  http.get('/api/entrenamientos', () => {
    return HttpResponse.json(entrenamientosData, { status: 200 });
  }),
  http.post('/api/entrenamientos', async ({ request }) => {
    const body = await request.json();
    const nuevo = {
      id: String(Date.now()),
      titulo: body.titulo,
      duracionMin: Number(body.duracionMin),
      categoria: body.categoria,
    };
    entrenamientosData = [...entrenamientosData, nuevo];
    detallesPorId[nuevo.id] = {
      id: nuevo.id,
      titulo: nuevo.titulo,
      caloriasQuemadas: Number(body.duracionMin) * 8,
      ejercicios: [
        { nombre: 'Entrada en calor dinámica', series: 2, repeticiones: '12' },
        { nombre: 'Trabajo principal planificado', series: 4, repeticiones: '10-12' },
      ],
    };
    return HttpResponse.json(nuevo, { status: 201 });
  }),
  http.post('/graphql', async ({ request }) => {
    const payload = await request.json();
    const id = payload?.variables?.id || '1';
    const detalle = detallesPorId[id] || {
      id,
      titulo: 'Plan de Entrenamiento',
      caloriasQuemadas: 300,
      ejercicios: [
        { nombre: 'Sentadilla libre', series: 3, repeticiones: '12' },
      ],
    };
    return HttpResponse.json({
      data: {
        detalleEntrenamiento: detalle,
      },
    });
  }),
];