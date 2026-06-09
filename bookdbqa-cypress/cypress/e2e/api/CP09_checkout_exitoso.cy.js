import user from '../../fixtures/user.json'
import url from '../../fixtures/url.json'

describe('CP-09 | API | Checkout exitoso con datos válidos', () => {

  it('CP-09 | POST /api/CheckOut/{userId} debe retornar 200 con datos válidos', () => {

    cy.request({
      method: 'POST',
      url: `${url.apiBase}/login`,
      body: {
        username: user.username,
        password: user.password
      },
      failOnStatusCode: false
    }).then((loginResponse) => {
      const token = loginResponse.body.token
      const userId = loginResponse.body.userDetails.userId

      cy.log('Token obtenido: ' + token)
      cy.log('UserId: ' + userId)

      cy.request({
        method: 'POST',
        url: `${url.apiBase}/CheckOut/${userId}`,
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
       body: {
  orderDetails: [
    {
      book: {
        bookId: 15,
        title: "string",
        author: "string",
        category: "string",
        price: 0,
        coverFileName: "string"
      },
      quantity: 1
    }
  ],
  cartTotal: 0
},
      })
    })
  })
})