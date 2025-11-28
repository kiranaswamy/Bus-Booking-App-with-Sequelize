const { Booking } = require('../module/booking');

const addBooking = async (req, res) => {
    try {
        const { user_id, bus_id } = req.body;
        await Booking.create({ user_id, bus_id });
        res.status(201).send("Booking created!");
    } catch (err) {
        console.log(err);
        res.status(500).send("Failed to create booking");
    }
};

const updateBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const { bus_id } = req.body;

        const booking = await Booking.findByPk(id);
        if (!booking) {
            return res.status(404).send("Booking not found");
        }

        booking.bus_id = bus_id;
        await booking.save();

        res.status(200).send("Booking updated");
    } catch (err) {
        console.log(err);
        res.status(500).send("Booking cannot be updated");
    }
};

const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const booking = await Booking.destroy({ where: { id } });

        if (!booking) {
            return res.status(404).send("Booking not found");
        }

        res.status(200).send("Booking deleted");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error while deleting booking");
    }
};

module.exports = {
    addBooking,
    updateBooking,
    deleteBooking
};
