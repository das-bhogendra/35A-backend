"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookService = void 0;
const book_repository_1 = require("../repository/book.repository");
const bookRepository = new book_repository_1.BookRepository();
class BookService {
    constructor() {
        this.getAllBooks = () => {
            try {
                const response = bookRepository
                    .getAllBooks()
                    .map((book) => ({
                    ...book,
                    title: book.title.toUpperCase(),
                }));
                return response;
            }
            catch (error) {
                console.error("Error in getAllBooks:", error);
                throw new Error("Failed to fetch books");
            }
        };
        this.createBook = (book) => {
            try {
                const exist = bookRepository.getOneBook(book.id);
                if (exist) {
                    throw new Error("Book with this ID already exists");
                }
                // Additional business logic can be placed here
                return bookRepository.createBook(book);
            }
            catch (error) {
                console.error("Error in createBook:", error);
                throw error; // bubble the error to controller
            }
        };
    }
}
exports.BookService = BookService;
//# sourceMappingURL=book.service.js.map