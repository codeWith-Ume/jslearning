// function MyButton() {
//     return (
//         <button>I am a button</button>
//     );
// }

// export default function MyApp() {
//     return (
//         <div>
//             <h1>Welcome to my app</h1>
//             <MyButton/>
//         </div>
//     )
// }


function MyHeading(){
    return (
        <h1>Heyy this is a something</h1>
    )
}

function MyParagraph(){
    return (
        <p>This is a paragraph</p>
    )
}

export default function MyApp() {
    return(
        <div>
            <h2>Combination of both</h2>
            <MyHeading/>
            <MyParagraph/>
        </div>

    )
}