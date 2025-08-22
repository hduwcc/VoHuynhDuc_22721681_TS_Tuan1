"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
    // Method to display book information
    getInfo() {
        return `${this.title} by ${this.author}, published in ${this.year}`;
    }
}
exports.Book = Book;
