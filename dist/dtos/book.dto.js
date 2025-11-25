"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBookDTO = void 0;
const book_type_1 = require("../types/book.type");
// Data Transfer Object - DTO
// How to process request and response data
exports.CreateBookDTO = book_type_1.BookSchema.pick({ id: true, title: true });
//# sourceMappingURL=book.dto.js.map