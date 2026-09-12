const express = require('express');
const router = express.Router();

const controller = require('../Controllers/UserController');

//define the routes
router.post('/createUser', controller.createUser);
router.post('/login', controller.loginUser);
// router.put('/:id', controller.  updateUser);
// router.get('/getAllUsers', controller.getAllUsers);
// router.get('/:id', controller.getUserById);
// router.delete('/:id', controller.deleteUser);

//export the router to use it in other files
module.exports = router;
