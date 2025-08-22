"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Retangle = void 0;
class Retangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    calculateArea() {
        return this.width * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.width + this.height);
    }
}
exports.Retangle = Retangle;
