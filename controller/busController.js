const { Bus } = require('../module/bus');

const addBus = async (req, res) => {
    try {
        const { bus_number, seats, available_seats } = req.body;
        await Bus.create({ bus_number, seats, available_seats });
        res.status(201).send(`Bus ${bus_number} is created!`);
    } catch (err) {
        console.log(err);
        res.status(500).send("Failed to create bus");
    }
};

const updateBus = async (req, res) => {
    try {
        const { id } = req.params;
        const { available_seats } = req.body;

        const bus = await Bus.findByPk(id);
        if (!bus) {
            return res.status(404).send("Bus not found");
        }

        bus.available_seats = available_seats;
        await bus.save();

        res.status(200).send("Bus updated");
    } catch (err) {
        console.log(err);
        res.status(500).send("Bus cannot be updated");
    }
};

const deleteBus = async (req, res) => {
    try {
        const { id } = req.params;
        const bus = await Bus.destroy({ where: { id } });

        if (!bus) {
            return res.status(404).send("Bus not found");
        }

        res.status(200).send("Bus deleted");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error while deleting bus");
    }
};

module.exports = {
    addBus,
    updateBus,
    deleteBus
};
