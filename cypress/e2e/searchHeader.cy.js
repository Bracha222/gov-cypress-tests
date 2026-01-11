import HeaderPage from '../pages/HeaderPage';

describe('Jobs search header', () => {
  beforeEach(() => {
    cy.viewport(1280, 800);

    cy.visit('https://govextra.gov.il/national-digital-agency/jobs/home/');
  });

  it('Search jobs with text', () => {
    HeaderPage.search('QA');
    //HeaderPage.jobResults().should('have.length.greaterThan', 0);
  });
it('Allows search with empty input', () => {
  HeaderPage.searchInput().clear();

  // הגשה בלי הקלדה
  HeaderPage.searchInput().type('{enter}');

  // בדיקת יציבות
  cy.get('ul.list-group').should('exist');
});
it('Search works using Enter key', () => {
  HeaderPage.searchInput()
    .clear()
    .type('Developer{enter}');

   HeaderPage.jobResults().should('exist');

});


  

});
