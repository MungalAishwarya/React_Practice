// import React from "react";

// function App() {
//   return (
//     <>
//     <h1>My Second React App</h1>
//     <h2>Welcome to my app!  </h2>
//     </>
//   )
// }
// export default App;


// import React from "react";
// function App(){
//   let employee ={ id: 101, name: "John Doe", department: "IT" }
//   return(
//     <>
//     <p> Employee id: {employee.id}</p>
//     <p> Employee name: {employee.name}</p>
//     <p> Employee department: {employee.department}</p>
//     </>
//   )
// }
// export default App;


// import React from "react";
// function App(){
//   let num1 = 10
//   let num2 = 20
//   return(
//     <>
    
//     <p>Sum of {num1} and {num2} is {num1 + num2}</p>
//     </>
//   )
// }
// export default App;


// function employee() {
//     return (
//       <>
//         <h2>empid: 101</h2>
//         <h2>empname: Gatha</h2>
//         <h2>empsalary: 3000</h2>
//       </>
//     )
// }

// export default employee;





// function App() {

//   let Name = "Ratan";
//   let empObj = { id: 101, Name: "Ratan", salary: 10000.0 };
//   const employees = [{ id: 101, Name: "Ratan", salary: 10000.0 },
//                      { id: 102, Name: "Gatha", salary: 20000.0 }   
//   ];
//   const fruits = ["Apple", "Banana", "Mango", "Orange"];


//   const listofitems = employees.map((employee) => (
//     <li key={employee.id}>
//       {employee.id} {employee.Name} {employee.salary}
//     </li>
//   ));


//   const listItems = fruits.map((fruit, index) => {
//     return<li key={index}>{fruit}</li>
// });


//   return (
//     <>
//       <h1>welcome to {Name} Sir</h1>

//       <p> Employee Details {empObj.id} - {empObj.Name} - {empObj.salary} </p>

//       <ol>{listofitems}</ol>

//       <h1>Array of Fruits</h1>

//       <ul>{listItems}</ul>

//     </>
//   );
// }
// export default App;




// import { useState } from "react";
// import React from "react";

// function App(){

//   let [count,setCount]=useState(0);
//   let [likes, setLikes] = useState(0);
//   let [dislikes, setDislikes] = useState(0);

//   let inlogic = () =>{
//     setCount(count+1)
//   }

//   let diclogic = () =>{
//     setCount(count-1)
//   }

//   let reset = () =>{
//     setCount(count=0)
//   }


//   const like = () => {
//     setLikes(likes + 1);
//   };

//   const dislike = () => {
//     setDislikes(dislikes + 1);
//   };

 

//   return(
//     <>
//       {/* <h1>The Counter = {count}</h1> */}
//       {/* <button onClick={inlogic} > increment_count </button>
//       <button onClick={diclogic} disabled={count === 0} > decrement_count </button>
//       <button onClick={reset} > reset </button><br/> 
//        */}

//         { count === 0?
//              <h1>Counter is at zero</h1>:
//               <h1>The Counter = {count}</h1>
//         }

//        <button onClick={ () => setCount(count + 1) } > increment_count </button>
//        <button onClick={ () => setCount(count - 1) } disabled={count === 0} > decrement_count </button>
//        <button onClick={ () => setCount(0) } > reset </button><br/>



//       {/* <h1>Likes = {likes}</h1>
//       <h1>Dislikes = {dislikes}</h1> */}
//       {/* <button onClick={like}>Like</button>
//       <button onClick={dislike}>Dislike</button> */}

//       {
//        likes === 0 && dislikes === 0 ? 
//         <h1>No feedback given</h1> :
//         <>
//         <h1>Likes = {likes}</h1>
//         <h1>Dislikes = {dislikes}</h1>
//         </>
        
//       }

//       <button onClick={ () => setLikes(likes + 1) } > Like </button>
//       <button onClick={ () => setDislikes(dislikes + 1) } > Dislike </button>

//     </>
//   )
// }

// export default App;





import React, { useState } from "react";

function App() {
  const [score, setScore] = useState(0);

  return (
    <>
      <h1> Cricket Score Counter</h1>
      <h2>Total Score: {score}</h2>

      <button onClick={() => setScore(score + 1)}>1 Run</button>
      <button onClick={() => setScore(score + 2)}>2 Runs</button>
      <button onClick={() => setScore(score + 3)}>3 Runs</button>
      <button onClick={() => setScore(score + 4)}>4 Runs</button>
      <button onClick={() => setScore(score + 6)}>6 Runs</button>

      <br /><br />

      <button onClick={() => setScore(0)}>Reset</button>
    </>
  );
}

export default App;