import { User } from "../types/user.type";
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
export declare class UserRepository implements IUserRepository {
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
//# sourceMappingURL=user.repository.d.ts.map