// "use strict";

// let myVariable = 42; // ReferenceError: myVariable is not defined
// console.log(myVariable)

// let billion = 1e5;
// console.log(billion);

// console.log(isFinite("str"));
// console.log(isNaN(5));

// let fruits = ["Apple", "Orange", "Plum"];

// for (let fruit of fruits) {
//     console.log(fruit);
// }

// let salaries = {
//     "John" : 100,
//     "Pete" : 300,
//     "Mary" : 250
// };


// //Loop over the values

// for (let value of Object.values(salaries)) {
//     console.log(value);
// }
// console.log (Object.keys(salaries))
// console.log (Object.values(salaries))
// console.log (Object.entries(salaries))

//Destructuring of Array

// let arr = ["JOHN", "SMITH"];

// let [firtName, surname] = arr;

// console.log(firtName);

// // skip items

// [surname] = arr;

// //set default

// [firstName, surname, city = "Raigarh"] = arr;

// console.log(city)

// ... rest operator
// let [...head] = arr;
// console.log(...head);

//Destructuring of objects

// const user = {
//     name: "aarav",
//     age: 24,
//     city: "korba"
// };

// const { name, age , city } = user;

// console.log(name)
// console.log(city)
// console.log(age)

// //rename a variable using :

// const { name: userName } = user;
// console.log(userName);

// //setting default value
// const { role = "Member" } = user;
// console.log(role);

// // rest operator
// const { anything, ...otherDetails } = user;
// console.log(otherDetails); 

//Nested destructuring

// const employee = {
//   id: 101,
//   name: "Riya",
//   address: {
//     city: "Korba",
//     state: "Chhattisgarh",
//     pin: 495677
//   }
// };

// const { name, address: { city, pin } } = employee;


//Smart function parameters

// function greetUser({ name = "Guest", role = "member" } = {}) {
//     console.log(name , role)
// }

//Date and time 
//Creation

//1st way
let now = new Date();
console.log(now)

//2nd way
const specificDate = new Date("2026-12-08");

//3rd way
const customDate = new Date(2026, 11, 8, 10, 30, 0);

//from milliseconds, I'll not do it.



