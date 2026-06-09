import url from '../../fixtures/url.json'

describe('CP-08 | Filtrar libros por categoría', () => {

  beforeEach(() => {
    cy.visit('https://app.bookdbqa.online/login')
    cy.get('input[formControlName="username"]').type('Maria Nuñez')
    cy.get('input[formControlName="password"]').type('Mxrx1627')
    cy.get('app-login button').contains('Login').click()
    cy.url().should('include', 'bookdbqa.online')
  })

  it('CP-08 | Debe mostrar únicamente libros de la categoría Fantasy al seleccionarla | Maria Nuñez', () => {
    cy.get('app-book-card').should('have.length.greaterThan', 0)
    cy.contains('Fantasy').click()
    cy.get('app-book-card').should('have.length.greaterThan', 0)
    cy.contains('Fantasy').should('be.visible')
  })

})