# Fitness Tracker - Rodrigo Olavarria (fitness-rodrigo-olavarria-pfy2202)

Aplicacion web desarrollada con React, Vite, React Router, Apollo Client y Mock Service Worker (MSW) para el seguimiento de planes de entrenamiento y visualizacion de su detalle.

## Arquitectura y Caracteristicas
- Listado de entrenamientos con API REST mock (MSW) y estados de carga, error y reintento.
- Formulario de registro con validacion y filtro por categoria (Todas, Fuerza, Cardio, HIIT, Movilidad).
- Vista de detalle de entrenamiento mediante consulta GraphQL mock con Apollo Client y MSW (calorias estimadas, series, repeticiones y ejercicios).
- Navegacion fluida entre listado y detalle con retorno al listado principal.

## Scripts Disponibles
- npm install
- npm run dev
- npm run lint
- npm run test
- npm run test:coverage
- npm run build
- npm run cypress:run

## Pruebas, Cobertura y Evidencias
- Pruebas unitarias e integracion (Jest + RTL + MSW): 2 suites / 12 pruebas aprobadas.
- Cobertura global: 100% Statements, 95.23% Branches, 100% Functions y 100% Lines (superando el umbral del 90%).
- Pruebas E2E (Cypress): 4 pruebas aprobadas (0 fallidas) en cypress/e2e/fitness.cy.js.
- Capturas en evidencias/:
  - evidencias/01-app-listado-filtro.png (vista principal con formulario, filtros y listado de entrenamientos)
  - evidencias/02-cobertura-jest.png (reporte de cobertura y pruebas aprobadas en Jest)
  - evidencias/03-cypress-e2e.png y evidencias/03b-cypress-fin.png (ejecucion y cierre de las 4 pruebas E2E en Cypress)
  - evidencias/04-app-detalle-graphql.png (vista de detalle con calorias estimadas y ejercicios)
- Registros de respaldo en evidencias/:
  - evidencias/01-lint-y-build.txt
  - evidencias/02-cobertura-jest.txt
  - evidencias/03-cypress-e2e.txt
  - evidencias/04-navegacion-verificacion.txt

Enlace al repositorio: https://github.com/Rodrigo1223/fitness-rodrigo-olavarria-pfy2202
