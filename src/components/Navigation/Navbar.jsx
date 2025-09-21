import { Link } from "react-router-dom";
import "./Navbar.css";
import { useContext } from "react";
import { NavContext } from "../../context/NavbarContext";

const Navbar = () => {
  let {setshowNavbar} = useContext(NavContext);
  return (
    <div className="fixed w-screen z-20 top-0 p-0 flex justify-between items-start">
      <Link to={"/"} className="left text-[5vw] uppercase font-bold p-[1vw] cursor-pointer">
        phk
      </Link>
      <div className="right flex flex-col gap-[7px] justify-center items-end bg-black  transition-all w-[20vw] h-[8vh] px-[2vw] relative cursor-pointer" onClick={()=>{
        setshowNavbar(true)
      }}>
        <div className="background bg-[#D3FD50] absolute top-0 left-0 transition-all w-full h-0"></div>
        <div className="w-full bg-transparent h-full flex gap-[7px] flex-col justify-center items-end z-10">
          <hr className="h-[0vh] w-[7vw] py-[0.8px] bg-white" />
          <hr className="h-[0vh] w-[3vw] py-[0.8px] bg-white" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
