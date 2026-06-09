import user from '../../fixtures/user.json'

describe('CP-10 | API | Checkout sin token de autenticación', () => {

  it('CP-10 | API | Error al comprar carrito sin token | Maria Nuñez', () => {
    cy.postCheckOutAPI(user.userId, '', 401)
  })

})