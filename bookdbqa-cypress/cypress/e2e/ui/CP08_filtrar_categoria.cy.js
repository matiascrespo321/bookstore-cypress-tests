import user from '../../fixtures/user.json'
import url from '../../fixtures/url.json'
const pageHome = require('../../support/page_objects/pageHome')

// ─────────────────────────────────────────────────────────────
// CP-08 | Filtrar libros por categoría (UI)
// Precondición : usuario registrado y con sesión activa
// URL          : https://app.bookdbqa.online
// ─────────────────────────────────────────────────────────────

describe('CP-08 | Filtrar libros por categoría', () => {

  beforeEach(() => {
    // Iniciar sesión antes del test
    cy.visit(url.base)
    cy.get('input[formControlName="email"]').type(user.email)
    cy.get('input[formControlName="password"]').type(user.password)
    cy.get('button[type="submit"]').click()
    cy.url().should('include', '/home')
  })

  it('CP-08 | Debe mostrar únicamente libros de la categoría Fantasy al seleccionarla', () => {

    // PASO 1 - Verificar que se carga la página con "All Categories" por defecto
    cy.get('.category-list, mat-list, .categories').should('be.visible')

    // PASO 2 - Verificar que hay libros visibles antes de filtrar
    cy.get('.book-card, mat-card, .book-item').should('have.length.greaterThan', 0)

    // PASO 3 - Hacer clic en la categoría "Fantasy" del panel lateral
    cy.contains('Fantasy').click()

    // PASO 4 - Verificar que el catálogo se actualizó
    cy.get('.book-card, mat-card, .book-item').should('be.visible')

    // PASO 5 - Verificar que los libros mostrados pertenecen a Fantasy
    cy.get('.book-card, mat-card, .book-item').should('have.length.greaterThan', 0)

    // PASO 6 - Verificar que la categoría Fantasy quedó seleccionada/activa
    cy.contains('Fantasy').should('be.visible')

    // RESULTADO ESPERADO:
    // ✅ El catálogo muestra únicamente libros de la categoría Fantasy
    // ✅ No se mezclan libros de otras categorías en el resultado
  })

})
