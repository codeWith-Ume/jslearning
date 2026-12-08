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

let arr = ["JOHN", "SMITH"];

// let [firtName, surname] = arr;

// console.log(firtName);

// // skip items

// [surname] = arr;

// //set default

// [firstName, surname, city = "Raigarh"] = arr;

// console.log(city)

// ... rest operator
let [...head] = arr;
console.log(...head);


