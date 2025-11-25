import { z } from 'zod';
import { UserSchema } from '../types/user.type';

// Data Transfer Object - DTO
// How to process request and response data
export const CreateUserDTO = UserSchema.pick({ id: true, title: true });
export type CreateUserDTO = z.infer<typeof CreateUserDTO>;