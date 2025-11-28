const express = require('express');
const route = express.Router();
const userController = require('../controller/userController');

route.post('/add', userController.addUser);
route.put('/update/:id', userController.updateUser);
route.delete('/delete/:id', userController.deleteUser);
route.get('/all', userController.getAllUsers);

module.exports = route;
