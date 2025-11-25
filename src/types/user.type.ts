import z from "zod";

// ---------------- User Schema ----------------
export const UserSchema = z.object({
  id: z.string().min(1, "User ID is required"),
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Valid email is required"),
  name: z.string().min(1, "Name is required"),
  age: z.number().optional(),
});

// Automatically create type from schema
export type User = z.infer<typeof UserSchema>;

// schema: more than type checking - runtime validation
// what defines the shape of data, what validates data -> user
