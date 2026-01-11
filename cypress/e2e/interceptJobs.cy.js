describe('Government services page - API status validation', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/govilHF/api/GetServices*').as('getServices');
    cy.intercept('POST', '**/BureausWebApi/Bureaus').as('getBureaus');
    cy.intercept('GET', '**/BureausWebApi/BureausIndexResources').as('getResources');

    cy.visit('https://www.gov.il/he/government-service-branches');
  });

  it('All main services API calls return status 200', () => {
    cy.wait('@getServices')
      .its('response.statusCode')
      .should('eq', 200);

    cy.wait('@getBureaus')
      .its('response.statusCode')
      .should('eq', 200);

    cy.wait('@getResources')
      .its('response.statusCode')
      .should('eq', 200);
  });
});
