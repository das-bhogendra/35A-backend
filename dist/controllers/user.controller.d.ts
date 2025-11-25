import { Request, Response } from 'express';
import { z } from 'zod';
export declare const UserSchema: z.ZodObject<{
    id: z.ZodString;
    username: z.ZodString;
    email: z.ZodString;
    name: z.ZodString;
    age: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type User = z.infer<typeof UserSchema>;
export declare const CreateUserDTOSchema: z.ZodObject<{
    id: z.ZodString;
    username: z.ZodString;
    email: z.ZodString;
    name: z.ZodString;
}, z.core.$strip>;
export type CreateUserDTO = z.infer<typeof CreateUserDTOSchema>;
export declare class UserController {
    createUser: (req: Request, res: Response) => Response<any, Record<string, any>>;
    getUsers: (req: Request, res: Response) => Response<any, Record<string, any>>;
    getUserById: (req: Request, res: Response) => Response<any, Record<string, any>>;
    updateUser: (req: Request, res: Response) => Response<any, Record<string, any>>;
    deleteUser: (req: Request, res: Response) => Response<any, Record<string, any>>;
}
//# sourceMappingURL=user.controller.d.ts.map