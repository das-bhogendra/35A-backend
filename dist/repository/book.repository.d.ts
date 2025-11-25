import { Book } from "../types/book.type";
export interface IBookRepository {
    getAllBooks(): Book[];
    getOneBook(id: string): Book | undefined;
    createBook(book: Book): Book;
}
export declare class BookRepository implements IBookRepository {
    getAllBooks(): Book[];
    getOneBook(id: string): Book | undefined;
    createBook(book: Book): Book;
}
//# sourceMappingURL=book.repository.d.ts.map