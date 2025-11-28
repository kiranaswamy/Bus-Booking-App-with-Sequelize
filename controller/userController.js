const { User } = require('../module/user');

const addUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        await User.create({ name, email });
        res.status(201).send(`User with name: ${name} is created!`);
    } catch (err) {
        console.log(err);
        res.status(500).send("Failed to create user");
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).send('User is not found');
        }

        user.name = name;
        await user.save();

        res.status(200).send('User has been updated');
    } catch (err) {
        console.log(err);
        res.status(500).send('User cannot be updated');
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.destroy({ where: { id } });

        if (!user) {
            return res.status(404).send('User is not found');
        }

        res.status(200).send('User is deleted');
    } catch (err) {
        console.log(err);
        res.status(500).send('Error encountered while deleting');
    }
};

module.exports = {
    addUser,
    updateUser,
    deleteUser
};
