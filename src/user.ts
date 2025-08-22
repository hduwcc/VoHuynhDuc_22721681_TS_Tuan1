export class User {
  private _name: string;

  constructor(name: string) {
    this._name = name;
  }

  // Getter for name
  get name(): string {
    return this._name;
  }

  // Setter for name (with validation)
  set name(newName: string) {
    if (newName.trim().length === 0) {
      throw new Error("Name cannot be empty.");
    }
    this._name = newName;
  }
}

// Example usage
const user = new User("Alice");
console.log(user.name); // Alice

user.name = "Bob";
console.log(user.name); // Bob

