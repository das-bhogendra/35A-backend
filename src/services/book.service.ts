import { IBookRepository, BookRepository } from "../repository/book.repository";
import { Book } from "../types/book.type";

const bookRepository: IBookRepository = new BookRepository();

export class BookService {

    getAllBooks = () => {
        try {
            const response = bookRepository
                .getAllBooks()
                .map((book) => ({
                    ...book,
                    title: book.title.toUpperCase(),
                }));

            return response;
        } catch (error) {
            console.error("Error in getAllBooks:", error);
            throw new Error("Failed to fetch books");
        }
    };

    createBook = (book: Book) => {
        try {
            const exist = bookRepository.getOneBook(book.id);

            if (exist) {
                throw new Error("Book with this ID already exists");
            }

            // Additional business logic can be placed here

            return bookRepository.createBook(book);

        } catch (error) {
            console.error("Error in createBook:", error);
            throw error; // bubble the error to controller
        }
    };
}
