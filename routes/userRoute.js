const express = require('express');
const router = express.Router();
const { getUsers, addUser, deleteUser, editUser } = require('../controllers/userController');
// get all users
router.get('/', getUsers);


// add user
router.post('/add', addUser);


// delete user
router.delete('/delete/:id', deleteUser);

// edit user
router.put('/edit/:id', editUser);

module.exports = router;