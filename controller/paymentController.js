const { Payment } = require('../module/payment');

const addPayment = async (req, res) => {
    try {
        const { booking_id, amount } = req.body;
        await Payment.create({ booking_id, amount });
        res.status(201).send("Payment created!");
    } catch (err) {
        console.log(err);
        res.status(500).send("Failed to create payment");
    }
};

const updatePayment = async (req, res) => {
    try {
        const { id } = req.params;
        const { amount } = req.body;

        const payment = await Payment.findByPk(id);
        if (!payment) {
            return res.status(404).send("Payment not found");
        }

        payment.amount = amount;
        await payment.save();

        res.status(200).send("Payment updated");
    } catch (err) {
        console.log(err);
        res.status(500).send("Payment cannot be updated");
    }
};

const deletePayment = async (req, res) => {
    try {
        const { id } = req.params;
        const payment = await Payment.destroy({ where: { id } });

        if (!payment) {
            return res.status(404).send("Payment not found");
        }

        res.status(200).send("Payment deleted");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error while deleting payment");
    }
};

module.exports = {
    addPayment,
    updatePayment,
    deletePayment
};
