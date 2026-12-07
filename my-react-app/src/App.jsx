// function MyButton() {
//   return (
//     <button>I am a button</button>
//   )
// }

// export default function MyApp(){
//   return (
//     <div>
//       <h1>Welcome to this page</h1>
//       <MyButton />
//     </div>
//   )
// }

// function MyHeading() {
//     return (
//         <h1>Heyy this is something</h1>
//     );
// }

// function MyParagraph() {
//     return (
//         <p>This is a paragraph</p>
//     );
// }

// export default function MyApp() {
//     return (
//         <div>
//             <h2>Combination of both</h2>
//             <MyHeading />
//             <MyParagraph />
//         </div>
//     );
// }

// function App() {
//   return (
//     <>
//       <h1>Ume Salma</h1>
//       <p>I have completed my BSc in Botany, Zoology and Chemistry.</p>
//       <h2>My Leanring Goal</h2>
//       <p>I want to become a happy person.</p>
//       <h3>My Interests</h3>
//       <p>Learning,Teaching and creating things</p>
//     </>
//   )
// }

// export default App;

//Variables

// function App(){
//   const name = "ume";
//   return (
//     <h1>Hello {name}</h1>
//   )
// }
// export default App;

// function App() {
//   const name = "Ume Salma";
//   const age = 21;
//   const city = "Lailunga";

//   return (
//     <>
//       <h1>My name is {name} </h1>
//       <p>My age is {age}</p>
//       <p>I am from {city} </p>
//     </>
//   );
// }

// export default App;


// Expressions inside JSX
// function App() {
//   const age = 21;

//   return (
//     <h1>Next year I will be {age + 1} years old.</h1>
//   );
// }

// export default App;

// function App() {
//   const num1 = 20;
//   const num2 = 10;

//   return (
//     <>
//       <h1>Calculator</h1>
//       <p>Addition:{num1 + num2} </p>
//       <p>Subtraction:{num1-num2}</p>
//       <p>Multiplication: {num1*num2} </p>
//       <p>Division: {num1/num2} </p>
//     </>
//   );
// }

// export default App;

//string concate
// import './App.css';
// function App() {
//   const firstName = "Ume";
//   const lastName = "Salma";
//   const country = "India";

//   return (
//     <>
//       <h1 className="Heading">My full name is {firstName + " " + lastName} </h1>
//       <p className='description'>I live in {country} </p>
//     </>
//   );
// }

// export default App;

//Inline-styling
// function App() {
//   return (
//     <h1 style={{
//       color: "pink",
//       fontSize: "30px",
//       textAlign: "center"
//     }}>
//       Hello Ume!
//     </h1>
//   );
// }

// export default App;


// function App() {
//   const name = "Ume Salma";

//   return (
//     <>
//       <h1 style={{
//         color: "purple",
//         fontSize: 35,
//         textAlign: "center"
//       }}>{name}</h1>
//       <p style={{
//         color: "grey",
//         fontSize: 20,
//       }}>I am learning React.</p>
//     </>
//   );
// }

// export default App;

//map
// function App() {
//   const skills = ["Python", "HTML", "CSS", "JavaScript", "React"];

//   return (
//     <>
//       <h1>My Learning Journey</h1>

//       {skills.map((skill) =>
//         <p>{skill}</p>
//       )}

//     </>
//   );
// }

// export default App;


//conditional rendering
function App() {
  const marks = 30;

  let result;

  if (marks >= 49) {
    result = <h1>you Passed</h1>;
  } else {
    result = <h1>You failed</h1>;
  }

  return (
    <div>
      {result}
    </div>
  )
}

export default App;


