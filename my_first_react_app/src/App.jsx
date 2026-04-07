// import Footer from "./Footer";
// import Greeting from "./Greeting";
// import Header from "./Header";

// function App(){
//     return(
//         <>
//         <Greeting></Greeting>
//         <Header></Header>
//         <Footer></Footer>
//         </>
//     )
// }
// export default App;



// my react scond app....

// function employee() {
//     return employee = {
//         empid: 101,
//         empname: "Gatha",
//         empsalary: 3e3
//     };
// }
// export default employee;



// my react third app....

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App





// My react fourth app

// import Blog from "./Blog";

// function App() {
//   return (
//     <>
//       <Blog />
//     </>
//   );
// }

// export default App;





// My react Fifth app ....

// function App() {
//   let name = "Ratan";

//   let employees = [
//     { id: 111, name: "Ratan", salary: 10000.45 },
//     { id: 222, name: "Kavya", salary: 40000.45 },
//     { id: 333, name: "Viraj", salary: 30000.45 }
//   ];

//   let fruits = ["Apple", "Mango", "Banana", "Orange"];
//   let vegetables=["Potato","Tomato","Biranjal","Carrot","Onion"]
//   // Convert employees into list items
//   let employeeListItems = employees.map(emp => (<li key={emp.id}>{emp.id} - {emp.name} - {emp.salary}</li>
//   ));

//   // Convert fruits into list items
//   let fruitListItems = fruits.map((fruit, index) => (
//     <li key={index}>{fruit}</li>
//   ));

//   // Convert fruits into list items
//   let vegetableListItems = vegetables.map((vegetable, index) => (
//     <li key={index}>{vegetable}</li>
//   ));

//   return (
//     <>
//       <h1>Welcome to {name} sir classes</h1>

//       <h1>Array of Employee Details</h1>
//       <ol>{employeeListItems}</ol>

//       <h1>Array of Fruits</h1>
//       <ul>{fruitListItems}</ul>

//       <h1>Array of Vegetables</h1>
//       <ul>{vegetableListItems}</ul>
//     </>
//   );
// }

// export default App;





// My react Six App ...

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




// My react Seven App ...

// import React, { useState } from "react";

// function App() {
//   const [score, setScore] = useState(0);

//   return (
//     <>
//       <h1> Cricket Score Counter</h1>
//       <h2>Total Score: {score}</h2>

//       <button onClick={() => setScore(score + 1)}>1 Run</button>
//       <button onClick={() => setScore(score + 2)}>2 Runs</button>
//       <button onClick={() => setScore(score + 3)}>3 Runs</button>
//       <button onClick={() => setScore(score + 4)}>4 Runs</button>
//       <button onClick={() => setScore(score + 6)}>6 Runs</button>

//       <br /><br />

//       <button onClick={() => setScore(0)}>Reset</button>
//     </>
//   );
// }

// export default App;



// My react Eight App ...

// import { useState } from 'react';
// import React from 'react';

// function BillCalculations() {
//     let bill = 10000;
//     const [discountPer,setDiscountPer]=useState(0);
    
//     //calculate the discount amount 
//     let disAmount = discountPer/100 *  bill;
//     //calculate the net amount pay 
//     let netAmount = bill - disAmount;
//   return (
//     <>
//       <h1>Total Bill Amount = {bill}</h1>
//       {
//           discountPer ==0? " " : <h1> Discount Per {discountPer} Amount = {disAmount}</h1>
//       }
//       <h1>Discount Per {discountPer} Amount = {disAmount}</h1>
//       <h1>Net Amount = {netAmount}</h1>
      
      
//       <button onClick={() => setDiscountPer(10)}>
//         10% discount
//       </button>
      
//       <button onClick={() => setDiscountPer(20)}>
//         20% discount
//       </button>
      
//       <button onClick={() => setDiscountPer(30)}>
//         30% discount
//       </button>
      
//       <button onClick={() => setDiscountPer(0)}>
//         reset
//       </button>
//     </>
//   );
// }

// export default BillCalculations;


// My react Nine App ...

//  import { useState } from "react";
// import "./App.css";

// function Uselanguage() {
//   const [language, setLanguage] = useState("Hindi");

//   const greetings = {
//     Hindi: "नमस्ते..! शुभ प्रभात 🙏",
//     English: "Hello..! Good Morning 🙏",
//     Marathi: "नमस्कार..! शुभ सकाळ 🙏",
//     Telugu: "నమస్తే..! శుభోదయం 🙏"
//   };

//   return (
//     <div className="container">
//       <h1>Select a Language</h1>

//       <div className="button-group">
//         <button onClick={() => setLanguage("Hindi")}>Hindi</button>
//         <button onClick={() => setLanguage("English")}>English</button>
//         <button onClick={() => setLanguage("Marathi")}>Marathi</button>
//         <button onClick={() => setLanguage("Telugu")}>Telugu</button>
//       </div>

//       <h2 className="greeting">{greetings[language]}</h2>
//     </div>
//   );
// }

// export default Uselanguage;


// My react Ten App ...


// import React from "react";
// import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// import Home from "./Home";
// import Veg from "./Veg";
// import Non_Veg from "./Non_Veg";

// function App() {
//   return (
//     <BrowserRouter>
//       <nav>
//         <Link to="/">Home</Link>  
//         <Link to="/veg"> Veg</Link>  
//         <Link to="/nonveg"> Non Veg</Link>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/veg" element={<Veg />} />
//         <Route path="/nonveg" element={<Non_Veg />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;




// My react First App ...

// import axios from "axios";
// import { useEffect } from "react";
// function App(){
//   let [msg,setMsg] = useState();
//   useEffect(() =>{
//     axios.get("")
//       .then(response => setMsg(response.data))
//       .catch(error =>console.log("Error fetching users:",error))
//   },[]);
//   return(
//     <>
//     <h1>REST API response {msg}</h1>
//     </>
//   )
// }
// export default App;



// my rect second app...
// import axios from "axios";
// import { useState, useEffect } from "react"; 
// function App(){
//   let [quote, setQuote] = useState();
  
//   useEffect(() =>{
//     axios.get("https://dummyjson.com/test")
//       .then(response => setQuote(response.data.quote))
//       .catch(error => console.log("Error fetching users:", error))
//   }, []);
  
//   return(
//     <>
//     <h1>REST API response {quote}</h1>
//     </>
//   )
// }

// export default App;


//my react third app...

// import React,{useEffect,useState } from 'react'
// import axios from "axios";
// function App(){
//   let [users,setUsers] = useState([]);
//   useEffect(()=>{
//     axios.get("http://jsonplaceholder.typicode.com/users")
//       .then(response => setUsers(response.data))
//       .catch(error => console.log("Error fetching users:",error))
//   },[]);

//   let listItems = users.map(user => (
//     <li key={user.id}> {user.name} {user.username} {user.email}</li>
//   ))
   
//   return(
//     <>
//      <ol>
//       {listItems}
//      </ol>
//     </>
//   )
// }

// export default App;




//my react fourth app...http://www.postalpincode.in/App-Details
// import axios from "axios";
// import { useState, useEffect } from "react"; // Add missing imports

// function App(){
//   //State to hold the fetched data
//   const [pincodeDetails, setPincodeDetails] = useState(null);
//   const [loading, setLoading] = useState(true); // Fixed typo: Looding -> loading

//   useEffect(() =>{
//     axios.get("https://api.postalpincode.in/pincode/431601")
//     .then(response =>{
//       setPincodeDetails(response.data); //Set the data in state
//       setLoading(false); //Data fetched stop loading 
//     })
//     .catch(error => {
//       console.log("Error fetching pincode details:",error);
//       setLoading(false);
//     });
//   }, []); //Empty dependency array means this runs once when component mounts

//   if (loading){ 
//     return <h1>Loading.....</h1>;0
//   }

//   // You need to return something when not loading
//   return (
//     <div>
//       <h1>Pincode Details</h1>
//       <pre>{JSON.stringify(pincodeDetails, null, 2)}</pre>
//     </div>
//   );
// }

// export default App;



//my rect six app;

import React from 'react';
import axios  from 'axios';

function App(){
     
    const DeleteData = () => {
        axios.delete('https://69a7f81a37caab4b8c6046ef.mockapi.io/Employee/2')
        .then(response => console.log("Data deleted successfully:",response.data))
        .catch(error => console.error("Error deleting data",error));
    };
    return(
        <>
        <h1> Data delete Successfully.</h1>
        <button onClick={DeleteData}>Delete Data</button>
        </>

    )  
}

export default App;