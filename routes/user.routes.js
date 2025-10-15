
import express from 'express';
import * as userController from '../controllers/user.controler.js';


const router = express.Router();

router.get('/', userController.getUsers);
router.post('/', userController.addUsers);
router.delete('/:index', userController.deleteUser);

export { router };