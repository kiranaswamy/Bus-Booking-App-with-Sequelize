const express = require('express');
const route = express.Router();
const bookingController = require('../controller/bookingController');

route.post('/add', bookingController.addBooking);
route.put('/update/:id', bookingController.updateBooking);
route.delete('/delete/:id', bookingController.deleteBooking);
route.get('/all', bookingController.getAllBookings);

module.exports = route;
