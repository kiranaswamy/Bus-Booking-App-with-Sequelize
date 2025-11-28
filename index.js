const express = require('express');
const app = express();

// Import routes
const userRoutes = require('./route/userRoutes');
const busRoutes = require('./route/busRoutes');
const bookingRoutes = require('./route/bookingRoutes');
const paymentRoutes = require('./route/paymentRoutes');

// Import models
const { User, Bus, Booking, Payment } = require('./module/user');

// Import DB
const db = require('./utilities/db-connection');

app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('Hi how are you');
});

// Use routes
app.use('/users', userRoutes);
app.use('/buses', busRoutes);
app.use('/bookings', bookingRoutes);
app.use('/payments', paymentRoutes);

// Sync DB and start server
db.sync().then(() => {
    app.listen(3000, () => {
        console.log('server is running');
    });
}).catch((err) => {
    console.log(err);
});
