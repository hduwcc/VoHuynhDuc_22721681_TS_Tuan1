"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(name) {
        this._name = name;
    }
    // Getter for name
    get name() {
        return this._name;
    }
    // Setter for name (with validation)
    set name(newName) {
        if (newName.trim().length === 0) {
            throw new Error("Name cannot be empty.");
        }
        this._name = newName;
    }
}
exports.User = User;
// Example usage
const user = new User("Alice");
console.log(user.name); // Alice
user.name = "Bob";
console.log(user.name); // Bob
