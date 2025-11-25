import z from "zod";
export declare const UserSchema: z.ZodObject<{
    id: z.ZodString;
    username: z.ZodString;
    email: z.ZodString;
    name: z.ZodString;
    age: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type User = z.infer<typeof UserSchema>;
//# sourceMappingURL=user.type.d.ts.map