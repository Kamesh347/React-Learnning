// import { useState } from "react";
// import heroImg from "./assets/hero.png";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
//import { useState } from "react";
import "./App.css";
// import Footer from "./components/Footer";
// import Header from "./components/Header";
// import Navbar from "./components/Navbar";
// import Student from "./components/Student";

function App() {
  //const [count, setCount] = useState(0);
  // function increase() {
  //   setCount(count + 1);
  // }

  // function decrease() {
  //   setCount(count - 1);
  // }
  // function reset() {
  //   setCount(0);
  // }

  // const name = "Kamesh";
  // const age = 22;
  //const isLoggedIn = true;
  // const hasNotification = true;
  const role = "manager";
  if (role === "admin") {
    return <h1> Admin Dashboard</h1>;
  }

  if (role === "manager") {
    return <h1> Manager Dashboard</h1>;
  }

  if (role === "user") {
    return <h1> User Dashboard</h1>;
  }

  return <h1> Access Denied</h1>;

  // return (
  //   <div>
  //     <h1>Dshboard</h1>
  //     {hasNotification && <p> You have new notification!</p>}
  //   </div>
  // );

  // return (
  //   <>
  //     <h1> Counter</h1>
  //     <h2> Count : {count}</h2>

  //     <button onClick={increase}> Incrase count</button>
  //     <button onClick={decrease}> Decrease count</button>
  //     <button onClick={reset}> Reset count</button>

  //      <Header />
  //     <Navbar />

  //     <div className="box">
  //       <h1> Hello {name}</h1>
  //       <h3> My age is {age}</h3>
  //       {/* {isLoggedIn ? <h1> Welcome user</h1> : <h1> Please Login</h1>} */}

  //       <Student name ="Rahul" age = {22} course= "React"/>

  //     </div>

  //     <Footer />
  //   </>
  // );
}

export default App;

// Jsx
//Props and Destructuring
//Props = prperties -> pass the data from Parent to child
//Destructuring
// useSate Hook -> React ka hook  used -> store and update data -> functional component

// const [state, setState] = useState(intialValue);
// state -> current value
// setState -> fucntion to update value
// useState -> react hook
// intialValue -> statt valeue

// useStae(0)

// React updates state
// 1
