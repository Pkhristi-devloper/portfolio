import { Link } from "react-router-dom";
import "./Navbar.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext } from "react";
import { NavContext } from "../../context/NavbarContext";

const FullNav = () => {
  let { setshowNavbar, showNavbar } = useContext(NavContext);
  useGSAP(
    function () {
      let tl = gsap.timeline();
      tl.to(".stairAnimation", {
        display: "block",
      });
      tl.from(".stair", {
        y: "-100%",
        stagger: {
          amount: 0.3,
        },
      });
      tl.to(".stairAnimation", {
        display: "none",
      });
      tl.from(
        ".container .elem",
        {
          duration: 0.1,
          opacity: 0,
          stagger: 0.1,
          scale: 0,
          delay: 0,
          rotateX: 45,
        },
        "-=1.2"
      );
    },
    [showNavbar]
  );
  return (
    <div className="w-screen h-screen overflow-hidden z-30 ">
      <div className="stairAnimation w-screen h-screen  fixed overflow-hidden">
        <div className=" w-full h-full flex overflow-hidden">
          <div className="stair bg-black w-1/6 h-full"></div>
          <div className="stair bg-black w-1/6 h-full"></div>
          <div className="stair bg-black w-1/6 h-full"></div>
          <div className="stair bg-black w-1/6 h-full"></div>
          <div className="stair bg-black w-1/6 h-full"></div>
          <div className="stair bg-black w-1/6 h-full"></div>
        </div>
      </div>
      <div className="mainpage">
        <div className="nav fixed w-screen top-0 flex justify-between items-center p-[5px]">
          <Link
            to={"/"}
            className="left text-[5vw] uppercase font-bold p-[1vw] cursor-pointer"
          >
            phk
          </Link>
          <div
            className="right relative flex items-center justify-center cursor-pointer w-[7vw] h-[7vw] "
            onClick={() => {
              setshowNavbar(false);
            }}
          >
            <div className="w-[8vw] absolute h-[2.5px] bg-[#D3FD50] rotate-45 "></div>
            <div className="w-[8vw] absolute h-[2.5px] bg-[#D3FD50] -rotate-45 "></div>
          </div>
        </div>
        <div className="container w-screen mt-[22vh] flex flex-col">
          <Link
            onClick={() => {
              setshowNavbar(false);
            }}
            to={"/projects"}
            className="elem relative border-t-[1px] cursor-pointer font-[font2] text-[8vw] font-bold tracking-tight text-center uppercase leading-[0.8] pt-[13px] border-y-white w-screen"
          >
            <h1>projects</h1>
            <div className="link transition-all w-screen absolute bg-[#D3FD50] top-0 flex flex-nowrap items-center justify-start h-full overflow-hidden gap[20vw] shrink-0 whitespace-nowrap text-black">
              <div className="moveX w-fit bg-[#D3FD50] flex  items-center justify-start gap-[2vw] h-full  px-[2vw] shrink-0">
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to see everything
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1603468620905-8de7d86b781e?q=80&w=876&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to see everything
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1566837945700-30057527ade0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
              <div className="moveX w-fit bg-[#D3FD50]  flex  items-center justify-start gap-[2vw] h-full  px-[2vw] shrink-0">
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to see everything
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1566837945700-30057527ade0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to see everything
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1603468620905-8de7d86b781e?q=80&w=876&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
            </div>
          </Link>
          <Link
            onClick={() => {
              setshowNavbar(false);
            }}
            to={"/agence"}
            className="elem relative border-t-[1px] cursor-pointer font-[font2] text-[8vw] font-bold tracking-tight text-center uppercase leading-[0.8] pt-[13px] border-y-white w-screen"
          >
            <h1>About</h1>
            <div className="link transition-all w-screen absolute bg-[#D3FD50] top-0 flex flex-nowrap items-center justify-start h-full overflow-hidden gap[20vw] shrink-0 whitespace-nowrap text-black">
              <div className="moveX w-fit bg-[#D3FD50] flex  items-center justify-start gap-[2vw] h-full  px-[2vw] shrink-0">
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to know everything
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=906&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to know everything
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1663023612721-e588768ef403?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
              <div className="moveX w-fit bg-[#D3FD50]  flex  items-center justify-start gap-[2vw] h-full  px-[2vw] shrink-0">
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to know everything
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1687686677116-40e822dfbc51?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to know everything
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://plus.unsplash.com/premium_photo-1752113495781-8b7dbc1750a0?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
            </div>
          </Link>
          <Link
            onClick={() => {
              setshowNavbar(false);
            }}
            to={"/contact"}
            className="elem relative border-t-[1px] cursor-pointer font-[font2] text-[8vw] font-bold tracking-tight text-center uppercase leading-[0.8] pt-[13px] border-y-white w-screen"
          >
            <h1>Contact</h1>
            <div className="link transition-all w-screen absolute bg-[#D3FD50] top-0 flex flex-nowrap items-center justify-start h-full overflow-hidden gap[20vw] shrink-0 whitespace-nowrap text-black">
              <div className="moveX w-fit bg-[#D3FD50] flex  items-center justify-start gap-[2vw] h-full  px-[2vw] shrink-0">
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to contact me
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to contact me
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
              <div className="moveX w-fit bg-[#D3FD50]  flex  items-center justify-start gap-[2vw] h-full  px-[2vw] shrink-0">
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to contact me
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to contact me
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
            </div>
          </Link>
          <Link
            onClick={() => {
              setshowNavbar(false);
            }}
            to={"/articles"}
            className="elem relative border-y-[1px] cursor-pointer font-[font2] text-[8vw] font-bold tracking-tight text-center uppercase leading-[0.8] pt-[13px] border-y-white w-screen"
          >
            <h1>Articles</h1>
            <div className="link transition-all w-screen absolute bg-[#D3FD50] top-0 flex flex-nowrap items-center justify-start h-full overflow-hidden gap[20vw] shrink-0 whitespace-nowrap text-black">
              <div className="moveX w-fit bg-[#D3FD50] flex  items-center justify-start gap-[2vw] h-full  px-[2vw] shrink-0">
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to read my articles
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1677694028118-e4ad83cec03e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to read my articles
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1677694028118-e4ad83cec03e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
              <div className="moveX w-fit bg-[#D3FD50]  flex  items-center justify-start gap-[2vw] h-full  px-[2vw] shrink-0">
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to read my articles
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1677694028118-e4ad83cec03e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
                <h1 className="my-auto whitespace-nowrap shrink-0 text-[7vw]">
                  click to read my articles
                </h1>
                <img
                  className="shrink-0 w-[17vw] h-[90%] object-cover rounded-full"
                  src="https://images.unsplash.com/photo-1677694028118-e4ad83cec03e?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FullNav;
