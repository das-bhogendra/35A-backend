import { User } from "../types/user.type";
export declare class UserService {
    getAllUsers: () => {
        username: string;
        id: string;
        email: string;
        name: string;
        age?: number | undefined;
    }[];
    createUser: (user: User) => {
        id: string;
        username: string;
        email: string;
        name: string;
        age?: number | undefined;
    };
    getUserById: (id: string) => {
        id: string;
        username: string;
        email: string;
        name: string;
        age?: number | undefined;
    };
    updateUser: (id: string, data: Partial<User>) => {
        id: string;
        username: string;
        email: string;
        name: string;
        age?: number | undefined;
    };
    deleteUser: (id: string) => boolean;
}
//# sourceMappingURL=user.service.d.ts.map