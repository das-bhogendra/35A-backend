"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
// ---------------- Dummy Data ----------------
const users = [
    { id: "user1", username: "john_doe", email: "john@example.com", name: "John Doe", age: 30 },
    { id: "user2", username: "jane_smith", email: "jane@example.com", name: "Jane Smith", age: 25 },
];
// ---------------- Repository Implementation ----------------
class UserRepository {
    getAllUsers() {
        return users;
    }
    getOneUser(id) {
        return users.find(user => user.id === id);
    }
    createUser(user) {
        users.push(user);
        return user;
    }
    findByEmail(email) {
        return users.find(user => user.email === email);
    }
    findByUsername(username) {
        return users.find(user => user.username === username);
    }
    findByEmailExceptId(email, id) {
        return users.find(user => user.email === email && user.id !== id);
    }
    findByUsernameExceptId(username, id) {
        return users.find(user => user.username === username && user.id !== id);
    }
    updateUser(id, data) {
        const index = users.findIndex(user => user.id === id);
        if (index === -1) {
            throw new Error("User not found");
        }
        users[index] = { ...users[index], ...data };
        return users[index];
    }
    deleteUser(id) {
        const index = users.findIndex(user => user.id === id);
        if (index === -1) {
            return false;
        }
        users.splice(index, 1);
        return true;
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=user.repository.js.map