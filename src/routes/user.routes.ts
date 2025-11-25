import { Router, Request, Response } from 'express';
import { UserController } from '../controllers/user.controller';

const router: Router = Router();

const userController = new UserController();

// GET all users
router.get('/', userController.getUsers);

// GET single user
router.get('/:id', userController.getUserById);

// POST create new user
router.post('/', userController.createUser);

// PUT update user
router.put('/:id', userController.updateUser);

// DELETE user
router.delete('/:id', userController.deleteUser);

export default router;
