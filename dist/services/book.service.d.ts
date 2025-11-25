import { Book } from "../types/book.type";
export declare class BookService {
    getAllBooks: () => {
        title: string;
        id: string;
        date?: string | undefined;
    }[];
    createBook: (book: Book) => {
        id: string;
        title: string;
        date?: string | undefined;
    };
}
//# sourceMappingURL=book.service.d.ts.map