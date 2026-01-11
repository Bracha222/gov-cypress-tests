describe('Override mainBanner on Prime Minister page', () => {
    it('injects mainBanner from Public Security into PM page', () => {

        cy.intercept(
            'GET',
            '**/prime_ministers_office**',
            (req) => {
                req.reply((res) => {
                    // שומרים כל מה שיש, ומחליפים רק mainBanner
                    res.send({
                        ...res.body,
                        ...require('../fixtures/mainBannerFromPublicSecurity.json')
                    })
                })
            }
        ).as('pmContent')

        cy.visit('https://www.gov.il/he/departments/prime_ministers_office/govil-landing-page')

        cy.wait('@pmContent')
        cy.get('a[href*="benefits_and_concessions"]').should('exist')
cy.get('img[alt*="הטבות והקלות לחיילי מילואים"]').should('exist')

    })
})
