// TODO: Create a global variable called globalCount
// TODO: Create an object literal with nested properties

// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function localScope() {
    let h = 10;
    console.log("Initial local variable h:", h);

// TODO: Create a function that tries to modify both variables
    globalCount = 8; // modify global
    h = 5; // modify local
    
    console.log("Modified globalCount:", globalCount);
    console.log("Modified local variable h:", h);
}

// TODO: Create a Student constructor function
class Student {
    constructor(name, grade, subject) {
        this.name = name;
        this.grade = grade;
        this.subject = subject;
    }
}

// TODO: Create several student instances
const student1 = new Student("Tamryn", "A", "JavaScript");
const student2 = new Student("Alex", "B", "Python");
const student3 = new Student("Riley", "A", "HTML");

console.log(student1, student2, student3);

// TODO: Create an object literal with nested properties
const person = {
    firstName: "Tamryn",
    lastName: "Ripepi",
    age: 25,
    address: {
        street: "4 Crete Road",
        city: "Cape Town",
    },
    contact: {
        email: "tamrynripepi00@gmail.com",
        phone: "074 522 2553" 
    }
};
console.log(person.firstName);
console.log(person.address.city);
console.log(person.contact.phone);



