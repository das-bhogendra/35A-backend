"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const book_controller_1 = require("../controllers/book.controller");
const router = (0, express_1.Router)();
const bookController = new book_controller_1.BookController();
router.get('/', bookController.getBooks);
router.get('/:bookid', bookController.getBookById);
// make a router that handle GET request that takes bookid
//:bookid and call bookcontroller.getBookById
// router.get('/:bookid,bookController.getBookById);
exports.default = router;
//# sourceMappingURL=book.routes.js.map