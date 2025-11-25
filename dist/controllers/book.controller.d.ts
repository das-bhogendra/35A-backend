import { Request, Response } from 'express';
import { z } from 'zod';
export declare const BookSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    date: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type Book = z.infer<typeof BookSchema>;
export declare const CreateBookDTOSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
}, z.core.$strip>;
export type CreateBookDTO = z.infer<typeof CreateBookDTOSchema>;
export declare class BookController {
    createBook: (req: Request, res: Response) => Response<any, Record<string, any>>;
    getBooks: (req: Request, res: Response) => Response<any, Record<string, any>>;
    getBookById: (req: Request, res: Response) => Response<any, Record<string, any>>;
}
//# sourceMappingURL=book.controller.d.ts.map