import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import SignupPro from "./components/SignupPro";
import EmployeeRegisterForm from "./components/EmployeeRegisterForm";
import EmployeeRegisterFormPro from "./components/EmployeeRegisterFormPro";
import Books from "./components/Books";
import BookAgain from "./components/BookAgain";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      {/* <h1>hello word</h1> */}

      {/* <SignupPro /> */}
      {/* <EmployeeRegisterFormPro /> */}
      {/* <Books /> */}
      <BookAgain />
    </div>
  );
}

export default App;
