describe('Appointment flow', () => {
  const START_URL = 'https://govisit.gov.il/he/authorities/authority/262';

  beforeEach(() => {
    cy.visit(START_URL, { timeout: 60000 });
  });

  it('Loop on services and check appointment navigation', () => {
    cy.get('gov-visit-ws-new-appointment-button button', { timeout: 20000 })
      .should('have.length.greaterThan', 0)
      .then(($buttons) => {
        const count = $buttons.length;

        for (let i = 0; i < count; i++) {
          cy.log(`Checking appointment button #${i + 1}`);

          // שליפה מחדש בכל איטרציה – חובה בגלל ניווט
          cy.get('gov-visit-ws-new-appointment-button button', { timeout: 20000 })
            .eq(i)
            .should('be.visible')
            .click({ force: true });

          // הדרישה של התרגיל
          cy.location('href', { timeout: 60000 })
            .should('include', 'govisit');

          // חזרה לנקודת ההתחלה לפני הכפתור הבא
          cy.visit(START_URL, { timeout: 60000 });
        }
      });
  });
});
