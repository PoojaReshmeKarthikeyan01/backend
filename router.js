const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');


router.get('/',userController.getAllUsers);
router.post('/',userController.createuser);
router.put('/:id',userController.updateUser);

module.exports = router;