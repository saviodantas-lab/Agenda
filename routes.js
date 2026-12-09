const express = require('express')
const route = express.Router()
const homeContreller = require('./src/controllers/homeController')
const loginController = require('./src/controllers/loginController')
const registerController = require('./src/controllers/registerController')
const contatoController = require('./src/controllers/contatoController')

const { loginRequired } = require('./src/middlewares/middleware')

// Rotas da home
route.get('/', homeContreller.index)

// Rotas de login
route.get('/login', loginController.index)
route.get('/register', registerController.index)
route.post('/register', registerController.register)
route.post('/login', loginController.login)
route.get('/logout', loginController.logout)

// Rotas de contato
route.get('/contato', loginRequired, contatoController.contato)
route.post('/registerContato', loginRequired, contatoController.registerContato)
route.get('/contato/:id', loginRequired, contatoController.editContato)
route.post('/contatoEdit/:id', loginRequired, contatoController.edit)
route.get('/contatoDelete/:id', loginRequired, contatoController.delete)

module.exports = route
