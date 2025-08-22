import { Person } from "./person";

export class Student extends Person{
    grade: string;

    constructor(name: string, age: number, grade: string) {
    super(name, age);  // call the Person constructor
    this.grade = grade;
  }

    displayAllInfo(): void{
        this.displayInfo;
        console.log(`Grade: ${this.grade}`);
    }
}
