import z from "zod";
export declare const BookSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    date: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type Book = z.infer<typeof BookSchema>;
//# sourceMappingURL=book.type.d.ts.map