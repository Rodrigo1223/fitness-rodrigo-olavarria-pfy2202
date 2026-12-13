describe('Fitness Tracker - Pruebas E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('1. Carga la aplicación y muestra el listado de entrenamientos con título, duración y categoría', () => {
    cy.contains('h1', 'Seguimiento de Entrenamientos').should('be.visible');
    cy.contains('Fuerza Tren Superior').should('be.visible');
    cy.contains('50 min').should('be.visible');
    cy.contains('Cardio Resistencia 5K').should('be.visible');
  });

  it('2. Filtra los entrenamientos por categoría', () => {
    cy.get('section[aria-label="Filtro por categoría"]').contains('button', 'Cardio').click();
    cy.contains('Cardio Resistencia 5K').should('be.visible');
    cy.contains('Fuerza Tren Superior').should('not.exist');
  });

  it('3. Registra un nuevo plan de entrenamiento y lo muestra en el listado', () => {
    cy.get('#titulo-plan').type('Full Body Resistencia');
    cy.get('#duracion-plan').clear().type('60');
    cy.get('#categoria-plan').select('Fuerza');
    cy.contains('button', 'Guardar entrenamiento').click();

    cy.contains('Full Body Resistencia').should('be.visible');
    cy.contains('60 min').should('be.visible');
  });

  it('4. Navega al detalle de un entrenamiento y muestra ejercicios, repeticiones y calorías', () => {
    cy.contains('a', 'Ver detalle').first().click();
    cy.contains('420 kcal').should('be.visible');
    cy.contains('Press banca con mancuernas').should('be.visible');
    cy.contains('10-12 repeticiones').should('be.visible');
  });
});