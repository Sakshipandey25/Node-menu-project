const express = require('express')
const menuRouter = require('./menu/menuRouter')
const routes = express.Router()

routes.use('/menu-items', menuRouter)

module.exports = routes;

