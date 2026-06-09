import user from '../../fixtures/user.json'
import url from '../../fixtures/url.json'

// ─────────────────────────────────────────────────────────────
// CP-10 | API - Checkout fallido con bookId inexistente
// Método   : POST
// Endpoint : /api/CheckOut/{userId}
// Resultado esperado: 4xx (error de negocio — libro no encontrado)
//
// ⚠️  ANTES DE CORRER: mismo setup que CP-09
//    (token y userId en fixtures/user.json)
// ─────────────────────────────────────────────────────────────

describe('CP-10 | API | Checkout fallido con bookId inexistente', () => {

  it('CP-10 | POST /api/CheckOut/{userId} debe retornar error con bookId inexistente', () => {
    // PASO 1 - Construir la URL con el userId del fixture
    const endpoint = `${url.apiBase}/CheckOut/${user.userId}`

    // PASO 2 - Enviar el request con un bookId que no existe en el sistema
    cy.request({
      method:  'POST',
      url:     endpoint,
      headers: {
        'Authorization': `Bearer ${user.token}`,
        'Content-Type':  'application/json'
      },
      body: {
        bookId: 999999   // ID inexistente — no corresponde a ningún libro real
      },
      failOnStatusCode: false   // Permite que Cypress no rompa con el error HTTP
    }).then((response) => {

      // PASO 3 - Verificar que el servidor rechazó la operación
      // RESULTADO ESPERADO : 400 / 404 (error de negocio)
      // RESULTADO OBTENIDO : se imprime en el log de Cypress
      cy.log('Status recibido: ' + response.status)
      expect(response.status).to.be.oneOf([400, 404, 422])

      // PASO 4 - Verificar que el body indica un error (no está vacío)
      expect(response.body).to.not.be.null

      // ✅ El servidor rechazó correctamente el checkout con un libro inexistente
      // ❌ Si retorna 200 → BUG: la API no valida la existencia del libro
    })
  })

})
