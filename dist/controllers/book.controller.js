"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookController = exports.CreateBookDTOSchema = exports.BookSchema = void 0;
const zod_1 = require("zod");
// ---------------- Schema ----------------
exports.BookSchema = zod_1.z.object({
    id: zod_1.z.string().min(1, { message: "Book ID is required" }),
    title: zod_1.z.string().min(1, { message: "Book title is required" }),
    date: zod_1.z.string().optional(),
});
// ---------------- DTO ----------------
exports.CreateBookDTOSchema = exports.BookSchema.pick({ id: true, title: true });
// ---------------- Dummy Data ----------------
const books = [
    { id: "B-1", title: "1984", date: "2022-10-11" },
    { id: "B-2", title: "To Kill a Mockingbird" }
];
// ---------------- Controller ----------------
class BookController {
    constructor() {
        this.createBook = (req, res) => {
            try {
                const validation = exports.CreateBookDTOSchema.safeParse(req.body);
                if (!validation.success) {
                    return res.status(400).json({ errors: validation.error });
                }
                const { id, title } = validation.data;
                const newBook = { id, title };
                books.push(newBook);
                return res.status(201).json(newBook);
            }
            catch (error) {
                console.error("Error creating book:", error);
                return res.status(500).json({
                    message: "Internal Server Error",
                    error
                });
            }
        };
        this.getBooks = (req, res) => {
            try {
                return res.status(200).json(books);
            }
            catch (error) {
                console.error("Error fetching books:", error);
                return res.status(500).json({
                    message: "Internal Server Error",
                    error
                });
            }
        };
        this.getBookById = (req, res) => {
            try {
                const { bookid } = req.params;
                const book = books.find(b => b.id === bookid);
                if (!book) {
                    return res.status(404).json({ message: "Book not found" });
                }
                return res.status(200).json(book);
            }
            catch (err) {
                console.error("Error fetching book:", err);
                return res.status(500).json({ message: "Internal Server Error" });
            }
        };
    }
}
exports.BookController = BookController;
//# sourceMappingURL=book.controller.js.map