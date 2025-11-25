import { Request, Response } from 'express';
import { z } from 'zod';

// ---------------- Schema ----------------
export const BookSchema = z.object({
    id: z.string().min(1, { message: "Book ID is required" }),
    title: z.string().min(1, { message: "Book title is required" }),
    date: z.string().optional(),
});

export type Book = z.infer<typeof BookSchema>;

// ---------------- DTO ----------------
export const CreateBookDTOSchema = BookSchema.pick({ id: true, title: true });
export type CreateBookDTO = z.infer<typeof CreateBookDTOSchema>;

// ---------------- Dummy Data ----------------
const books: Book[] = [
    { id: "B-1", title: "1984", date: "2022-10-11" },
    { id: "B-2", title: "To Kill a Mockingbird" }
];

// ---------------- Controller ----------------
export class BookController {

    createBook = (req: Request, res: Response) => {
        try {
            const validation = CreateBookDTOSchema.safeParse(req.body);

            if (!validation.success) {
                return res.status(400).json({ errors: validation.error });
            }

            const { id, title } = validation.data;

            const newBook: Book = { id, title };
            books.push(newBook);

            return res.status(201).json(newBook);

        } catch (error) {
            console.error("Error creating book:", error);
            return res.status(500).json({
                message: "Internal Server Error",
                error
            });
        }
    };

    getBooks = (req: Request, res: Response) => {
        try {
            return res.status(200).json(books);
        } catch (error) {
            console.error("Error fetching books:", error);
            return res.status(500).json({
                message: "Internal Server Error",
                error
            });
        }
    };
    getBookById = (req: Request, res: Response) => {
    try {
        const { bookid } = req.params;

        const book = books.find(b => b.id === bookid);

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        return res.status(200).json(book);

    } catch (err) {
        console.error("Error fetching book:", err);
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

}
