const express = require('express')
const routes = express.Router();
const {menuCreateController, menuFetchController, menuSingleFetchController, menuUpdateController, menuRemoveController} = require('../../controller/menuController')

// routes.post('/', (req, res) => {
//     console.log("default routes called");
// })

routes.post('/', menuCreateController)
routes.get('/', menuFetchController)
routes.get('/:id', menuSingleFetchController)
routes.put('/:id', menuUpdateController)
routes.delete('/:id', menuRemoveController)
module.exports = routes;