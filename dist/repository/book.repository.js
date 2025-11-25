"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookRepository = void 0;
const books = [
    { id: "B-1", title: "1984", date: "2022-10-11" },
    { id: "B-2", title: "To Kill a Mockingbird" },
];
// Repository Implementation 
class BookRepository {
    getAllBooks() {
        return books;
    }
    getOneBook(id) {
        return books.find(book => book.id === id);
    }
    createBook(book) {
        books.push(book);
        return book;
    }
}
exports.BookRepository = BookRepository;
//# sourceMappingURL=book.repository.js.map