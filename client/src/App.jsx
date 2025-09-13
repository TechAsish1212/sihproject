import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Prediction from "./pages/Prediction";
import AiAssistant from "./pages/AiAssistant";


const App = () => {
  return (
    <Routes>
      {/* Layout wraps Navbar + Outlet */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/prediction" element={<Prediction />} />
        <Route path="/ai-assistant" element={<AiAssistant />} />
        {/* you can add more routes later, like /about, /contact, etc */}
      </Route>
    </Routes>
  );
};

export default App;
