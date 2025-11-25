import { z } from 'zod';
export declare const CreateBookDTO: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
}, z.core.$strip>;
export type CreateBookDTO = z.infer<typeof CreateBookDTO>;
//# sourceMappingURL=book.dto.d.ts.map