const express = require('express');
const router = express.Router();

const controller = require('../Controllers/UserController');

//define the routes
router.post('/createUser', controller.createUser);
router.post('/login', controller.loginUser);
// router.put('/updateUser/:id', controller.  updateUser);
// router.get('/getAllUsers', controller.getAllUsers);
// router.get('/getUser/:id', controller.getUserById);
// router.delete('/deleteUser/:id', controller.deleteUser);

//export the router to use it in other files
module.exports = router;
