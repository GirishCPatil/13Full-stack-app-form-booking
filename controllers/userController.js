const userModel = require('../models/userModel');


const getUsers =async (req, res) => {
    try {
        const users =await userModel.findAll();
        res.json(users);
        
    } catch (error) {
        res.status(500).send('Error retrieving users');
    }
} 

const addUser = async (req, res) => {
    try {
        const { userName, phoneNumber, email } = req.body;
        const newUser = await userModel.create({ userName, phoneNumber, email });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).send('Error adding user');
    }
}

const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await userModel.findByPk(userId);
        if (user) {
            user.destroy();
            res.status(200).send('User deleted successfully');
        } else {
            res.status(404).send('User not found');
        }
    } catch (error) {
        res.status(500).send('Error deleting user');
    }
}


const editUser =async (req, res) => {
    try {
        const userId = req.params.id;
        const { userName, phoneNumber, email } = req.body;
        const user = await userModel.findByPk(userId);
        if (user) {
            user.userName = userName;
            user.phoneNumber = phoneNumber;
            user.email = email;
            await user.save();
            res.status(200).json(user);
        } else {
            res.status(404).send('User not found');
        }

    } catch (error) {
        res.status(500).send('Error editing user');
    }
}


module.exports = {
    getUsers,
    addUser,
    deleteUser,
    editUser
};
