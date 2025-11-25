"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("../controllers/user.controller");
const router = (0, express_1.Router)();
const userController = new user_controller_1.UserController();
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
exports.default = router;
//# sourceMappingURL=user.routes.js.map