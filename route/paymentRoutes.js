const express = require('express');
const route = express.Router();
const paymentController = require('../controller/paymentController');

route.post('/add', paymentController.addPayment);
route.put('/update/:id', paymentController.updatePayment);
route.delete('/delete/:id', paymentController.deletePayment);
route.get('/all', paymentController.getAllPayments);

module.exports = route;
