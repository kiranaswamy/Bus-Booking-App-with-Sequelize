const express = require('express');
const route = express.Router();
const busController = require('../controller/busController');

route.post('/add', busController.addBus);
route.put('/update/:id', busController.updateBus);
route.delete('/delete/:id', busController.deleteBus);
route.get('/all', busController.getAllBuses);

module.exports = route;
