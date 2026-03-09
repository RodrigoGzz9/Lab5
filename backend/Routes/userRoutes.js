const express = require('express');
const userController = require('../Controllers/userController.js');
const router = express.Router();
// Rutas para los usuarios
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);
module.exports = router;