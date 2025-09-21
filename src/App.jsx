/* eslint-disable no-unused-vars */
import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Agence from "./pages/Agence";
import Navbar from "./components/Navigation/Navbar";
import FullNav from "./components/Navigation/FullNav";
import { useContext } from "react";
import { NavContext } from "./context/NavbarContext";
import Contact from "./pages/Contact";


const App = () => {
  let {showNavbar} = useContext(NavContext);
  return (
    <div className=" overflow-x-hidden w-screen ">
      
      {showNavbar ? <FullNav /> : 
      <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/agence" element={<Agence />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>      
      </>
}
    </div>
  );
};

export default App;
