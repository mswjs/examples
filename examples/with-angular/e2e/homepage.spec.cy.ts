it('receives a mocked response to a REST API request', () => {
  cy.visit('/')

  cy.contains('p', 'Hello, John!').should('be.visible')
})

it('receives a mocked response to a GraphQL API request', () => {
  cy.visit('/')
  cy.contains('button', 'Fetch movies').click()

  cy.get('li').should('have.length', 3)
  cy.get('li').eq(0).should('have.text', 'The Lord of The Rings')
  cy.get('li').eq(1).should('have.text', 'The Matrix')
  cy.get('li').eq(2).should('have.text', 'Star Wars: The Empire Strikes Back')
})
