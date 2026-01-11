class HeaderPage {
  searchInput() {
    return cy
      .get('input[name="search"]')
      .filter(':enabled')
      .first();
  }

  submitSearch() {
    return this.searchInput().closest('form').submit();
  }

  jobResults() {
    return cy.get('ul.list-group li');
  }

  search(text) {
    this.searchInput()
      .should('be.visible')
      .clear()
      .type(text);

    this.submitSearch();
  }
}

export default new HeaderPage();
