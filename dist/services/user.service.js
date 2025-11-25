"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const user_repository_1 = require("../repository/user.repository");
const userRepository = new user_repository_1.UserRepository();
class UserService {
    constructor() {
        this.getAllUsers = () => {
            try {
                const response = userRepository
                    .getAllUsers()
                    .map((user) => ({
                    ...user,
                    username: user.username.toUpperCase(), // optional transformation
                }));
                return response;
            }
            catch (error) {
                console.error("Error in getAllUsers:", error);
                throw new Error("Failed to fetch users");
            }
        };
        this.createUser = (user) => {
            try {
                const existById = userRepository.getOneUser(user.id);
                if (existById) {
                    throw new Error("User with this ID already exists");
                }
                const existByEmail = userRepository.findByEmail(user.email);
                if (existByEmail) {
                    throw new Error("Email already exists");
                }
                const existByUsername = userRepository.findByUsername(user.username);
                if (existByUsername) {
                    throw new Error("Username already exists");
                }
                // Additional business logic can be added here
                return userRepository.createUser(user);
            }
            catch (error) {
                console.error("Error in createUser:", error);
                throw error; // bubble error to controller
            }
        };
        this.getUserById = (id) => {
            try {
                const user = userRepository.getOneUser(id);
                if (!user) {
                    throw new Error("User not found");
                }
                return user;
            }
            catch (error) {
                console.error("Error in getUserById:", error);
                throw error;
            }
        };
        this.updateUser = (id, data) => {
            try {
                const existing = userRepository.getOneUser(id);
                if (!existing) {
                    throw new Error("User not found");
                }
                // Unique validations
                if (data.email && userRepository.findByEmailExceptId(data.email, id)) {
                    throw new Error("Email already exists");
                }
                if (data.username && userRepository.findByUsernameExceptId(data.username, id)) {
                    throw new Error("Username already exists");
                }
                return userRepository.updateUser(id, data);
            }
            catch (error) {
                console.error("Error in updateUser:", error);
                throw error;
            }
        };
        this.deleteUser = (id) => {
            try {
                const existing = userRepository.getOneUser(id);
                if (!existing) {
                    throw new Error("User not found");
                }
                return userRepository.deleteUser(id);
            }
            catch (error) {
                console.error("Error in deleteUser:", error);
                throw error;
            }
        };
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map