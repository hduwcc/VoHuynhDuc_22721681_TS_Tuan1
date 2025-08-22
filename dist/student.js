"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
const person_1 = require("./person");
class Student extends person_1.Person {
    constructor(name, age, grade) {
        super(name, age); // call the Person constructor
        this.grade = grade;
    }
    displayAllInfo() {
        this.displayInfo;
        console.log(`Grade: ${this.grade}`);
    }
}
exports.Student = Student;
