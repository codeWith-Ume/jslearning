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
// let now = new Date();
// console.log(now)

// //2nd way
// const specificDate = new Date("2026-12-08");

// //3rd way
// const customDate = new Date(2026, 11, 8, 10, 30, 0);

// //from milliseconds, I'll not do it.

//getting date and time components
// const d = new Date();

// d.getFullYear(); // e.g., 2026 (always use getFullYear, not getYear)
// d.getMonth();    // 0–11 (0 = Jan, 11 = Dec) -> add +1 for human month
// d.getDate();     // 1–31 (day of the month)
// d.getDay();      // 0–6 (0 = Sunday, 6 = Saturday)
// d.getHours();    // 0–23
// d.getMinutes();  // 0–59
// d.getSeconds();  // 0–59
// d.getTime();     // Milliseconds since Jan 1, 1970 (or use Date.now())


//for modify we use .setDate
// const date = new Date(2026, 11, 8); // Dec 8, 2026

// // Add 5 days
// date.setDate(date.getDate() + 5); // Automatically becomes Dec 13, 2026

// // Add 30 days -> rolls over into January 2027 automatically
// date.setDate(date.getDate() + 30);


//indian
// const today = new Date();
// console.log(today.toLocaleDateString("en-IN"));


//json.stringify
// let student = {
//   name: 'John',
//   age: 30,
//   isAdmin: false,
//   courses: ['html', 'css', 'js'],
//   spouse: null
// };

// let json = JSON.stringify(student);

// console.log(typeof json); 

// console.log(json);

// const user = {
//   name: "Aarav",
//   password: "secretPassword123",
//   city: "Korba",
//   toJSON() {
//     return {
//       name: this.name,
//       password: this.password,
//       city: this.city
//     };
//   }
// };

// console.log(JSON.stringify(user));


// const jsonString = '{"name":"Aarav","age":24,"isStudent":true}';


// const user = JSON.parse(jsonString);

// console.log(user.name); 
// console.log(user.age);  



//custom error

// class ValidationError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "ValidationError";
//     }
// }

// function registerUser(user) {
//     if (!user.email) {
//         throw new ValidationError("Email is required");
//     }
//     console.log("User Registered");
// }

// try {
//   registerUser({ name: "Rohan" }); 
// } catch (err) {
//   if (err instanceof ValidationError) {
//     console.log("Form Mistake:", err.message); 
//   } else {
//     console.log("Unexpected Crash:", err.message); 
//   }
// }





