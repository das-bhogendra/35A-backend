import { User } from "../types/user.type";

// ---------------- Dummy Data ----------------
const users: User[] = [
    { id: "user1", username: "john_doe", email: "john@example.com", name: "John Doe", age: 30 },
    { id: "user2", username: "jane_smith", email: "jane@example.com", name: "Jane Smith", age: 25 },
];

// ---------------- Repository Interface ----------------
export interface IUserRepository {
    getAllUsers(): User[];
    getOneUser(id: string): User | undefined;
    createUser(user: User): User;

    findByEmail(email: string): User | undefined;
    findByUsername(username: string): User | undefined;

    findByEmailExceptId(email: string, id: string): User | undefined;
    findByUsernameExceptId(username: string, id: string): User | undefined;

    updateUser(id: string, data: Partial<User>): User;
    deleteUser(id: string): boolean;
}

// ---------------- Repository Implementation ----------------
export class UserRepository implements IUserRepository {

    getAllUsers(): User[] {
        return users;
    }

    getOneUser(id: string): User | undefined {
        return users.find(user => user.id === id);
    }

    createUser(user: User): User {
        users.push(user);
        return user;
    }

    findByEmail(email: string): User | undefined {
        return users.find(user => user.email === email);
    }

    findByUsername(username: string): User | undefined {
        return users.find(user => user.username === username);
    }

    findByEmailExceptId(email: string, id: string): User | undefined {
        return users.find(user => user.email === email && user.id !== id);
    }

    findByUsernameExceptId(username: string, id: string): User | undefined {
        return users.find(user => user.username === username && user.id !== id);
    }

    updateUser(id: string, data: Partial<User>): User {
        const index = users.findIndex(user => user.id === id);

        if (index === -1) {
            throw new Error("User not found");
        }

        users[index] = { ...users[index], ...data };
        return users[index];
    }

    deleteUser(id: string): boolean {
        const index = users.findIndex(user => user.id === id);

        if (index === -1) {
            return false;
        }

        users.splice(index, 1);
        return true;
    }
}
