// =====================================
// Step 2. Practice Array Destructuring
// =====================================

const fruits = ["Apple", "Banana", "Orange", "Mango"];

// Basic destructuring
const [firstFruit, secondFruit] = fruits;

console.log("First Fruit:", firstFruit);
console.log("Second Fruit:", secondFruit);

// Skipping elements
const [,, thirdFruit] = fruits;

console.log("Third Fruit:", thirdFruit);


// =====================================
// Step 3. Practice Object Destructuring
// =====================================

const student = {
    name: "Emmanuel",
    age: 19,
    course: "BSIT"
};

// Object destructuring
const { name, age, course } = student;

console.log("Name:", name);
console.log("Age:", age);
console.log("Course:", course);


// =====================================
// Step 4. Use Advanced Destructuring
// =====================================

const user = {
    username: "admin",
    profile: {
        email: "admin@email.com",
        address: "Philippines"
    }
};

// Nested destructuring
const {
    username,
    profile: { email, address }
} = user;

console.log("Username:", username);
console.log("Email:", email);
console.log("Address:", address);

// Default values
const settings = {
    theme: "dark"
};

const { theme, language = "English" } = settings;

console.log("Theme:", theme);
console.log("Language:", language);

// Variable renaming
const person = {
    firstName: "Juan",
    lastName: "Dela Cruz"
};

const { firstName: fName, lastName: lName } = person;

console.log("First Name:", fName);
console.log("Last Name:", lName);


// =====================================
// Step 5. Use Destructuring in Functions
// =====================================

// Object destructuring in function parameters
function displayStudent({ name, course }) {
    console.log(`${name} is enrolled in ${course}`);
}

displayStudent(student);

// Array destructuring in function parameters
function showCoordinates([x, y]) {
    console.log(`X Coordinate: ${x}`);
    console.log(`Y Coordinate: ${y}`);
}

showCoordinates([10, 20]);