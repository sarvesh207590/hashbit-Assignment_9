// Assignment 9 - JavaScript Practice

// 1. Variable declarations using let, const, and var - scope differences
function demonstrateVariableScopes() {
    // var - function scoped, can be redeclared and updated
    var varVariable = "I'm a var variable";

    // let - block scoped, can be updated but not redeclared
    let letVariable = "I'm a let variable";

    // const - block scoped, cannot be updated or redeclared
    const constVariable = "I'm a const variable";

    console.log("Global scope - var:", varVariable);
    console.log("Global scope - let:", letVariable);
    console.log("Global scope - const:", constVariable);

    if (true) {
        var varInBlock = "var inside block";
        let letInBlock = "let inside block";
        const constInBlock = "const inside block";
    }

    console.log("Outside block - var accessible:", varInBlock);
    // letInBlock and constInBlock are not accessible here due to block scope
}

// 2. Array with five fruit names
const fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

// Function that returns the second fruit in the array
function getSecondFruit(fruitsArray) {
    return fruitsArray[1];
}

// 3. Function that adds element with push() and removes with pop()
function manipulateArray(arr) {
    arr.push("New Element");
    arr.pop();
    return arr;
}

// 4. Array of numbers and function using map() to square each number
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function squareNumbers(numbersArray) {
    return numbersArray.map(num => num * num);
}

// 5. Function that filters out even numbers using filter()
function filterOddNumbers(numbersArray) {
    return numbersArray.filter(num => num % 2 !== 0);
}

// 6. Object called person with name, age, and occupation properties
const person = {
    name: "John Doe",
    age: 30,
    occupation: "Software Developer"
};

// Function that logs greeting message using object properties
function greetPerson(personObj) {
    const greeting = `Hello! My name is ${personObj.name}, I am ${personObj.age} years old, and I work as a ${personObj.occupation}.`;
    console.log(greeting);
    return greeting;
}

// 7. Function that calculates rectangle area from width and height properties
function calculateRectangleArea(rectangle) {
    return rectangle.width * rectangle.height;
}

// 8. Function that returns array of object keys using Object.keys()
function getObjectKeys(obj) {
    return Object.keys(obj);
}

// 9. Function that merges two objects using Object.assign()
function mergeObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}

// 10. Function that uses reduce() to calculate sum of numbers in array
function calculateSum(numbersArray) {
    return numbersArray.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

// Test all functions
console.log("Question 1 - Variable Scopes:");
demonstrateVariableScopes();

console.log("\nQuestion 2 - Second fruit:", getSecondFruit(fruits));

console.log("\nQuestion 3 - Manipulated array:", manipulateArray(["Item1", "Item2", "Item3"]));

console.log("\nQuestion 4 - Squared numbers:", squareNumbers(numbers));

console.log("\nQuestion 5 - Odd numbers:", filterOddNumbers(numbers));

console.log("\nQuestion 6 - Person greeting:");
greetPerson(person);

console.log("\nQuestion 7 - Rectangle area:", calculateRectangleArea({ width: 10, height: 5 }));

console.log("\nQuestion 8 - Object keys:", getObjectKeys(person));

console.log("\nQuestion 9 - Merged objects:", mergeObjects({ name: "John" }, { age: 25 }));

console.log("\nQuestion 10 - Sum of numbers:", calculateSum(numbers));