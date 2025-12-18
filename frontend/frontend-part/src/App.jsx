import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./component/home";
import Login from "./component/login";
import Register from "./component/register";
import { ContextFuntion } from "./context/context";
import { ToastContainer } from "react-toastify";
function App() {
  return (
    <>
      <ToastContainer></ToastContainer>
      <BrowserRouter>
        <ContextFuntion>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </ContextFuntion>
      </BrowserRouter>
    </>
  );
}

export default App;
