import { IUserRepository, UserRepository } from "../repository/user.repository";
import { User } from "../types/user.type";

const userRepository: IUserRepository = new UserRepository();

export class UserService {

    getAllUsers = () => {
        try {
            const response = userRepository
                .getAllUsers()
                .map((user) => ({
                    ...user,
                    username: user.username.toUpperCase(), // optional transformation
                }));

            return response;

        } catch (error) {
            console.error("Error in getAllUsers:", error);
            throw new Error("Failed to fetch users");
        }
    };

    createUser = (user: User) => {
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

        } catch (error) {
            console.error("Error in createUser:", error);
            throw error; // bubble error to controller
        }
    };

    getUserById = (id: string) => {
        try {
            const user = userRepository.getOneUser(id);

            if (!user) {
                throw new Error("User not found");
            }

            return user;

        } catch (error) {
            console.error("Error in getUserById:", error);
            throw error;
        }
    };

    updateUser = (id: string, data: Partial<User>) => {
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

        } catch (error) {
            console.error("Error in updateUser:", error);
            throw error;
        }
    };

    deleteUser = (id: string) => {
        try {
            const existing = userRepository.getOneUser(id);

            if (!existing) {
                throw new Error("User not found");
            }

            return userRepository.deleteUser(id);

        } catch (error) {
            console.error("Error in deleteUser:", error);
            throw error;
        }
    };
}
