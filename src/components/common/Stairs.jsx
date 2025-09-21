/* eslint-disable react/prop-types */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { useLocation } from "react-router-dom";

const Stairs = (props) => {
  let currentPath = useLocation().pathname;
  const pageRef = useRef(null)
  const parentStairs = useRef(null);
  useGSAP(
    function () {
      let tl = new gsap.timeline();
      tl.to(parentStairs.current, {
        display: "block",
        backgroundColor:"white",
      });
      tl.from(".stairs", {
        y: "-100%",
        stagger: {
          amount: -0.3,
        },
      });
      tl.to(parentStairs.current,{
        backgroundColor:"transparent",
      })
      tl.to(".stairs", {
        y: "100%",
        
        stagger: {
          amount: 0.3,
        },
      });
      tl.to(parentStairs.current, {
        display: "none",
      });
      tl.to(".stairs", {
        y: "0%",
      });
      gsap.from(pageRef.current, {
        opacity: 0,
        backgroundColor:"white",
        scale:1.5,
        delay:1,
      })
    },
    [currentPath]
  );
  return (
    <div>
      <div ref={parentStairs} className="w-screen overflow-hidden h-screen bg-white fixed z-[20]">
        <div className=" w-screen overflow-hidden h-screen flex ">
          <div className="stairs bg-black w-1/6 h-full"></div>
          <div className="stairs bg-black w-1/6 h-full"></div>
          <div className="stairs bg-black w-1/6 h-full"></div>
          <div className="stairs bg-black w-1/6 h-full"></div>
          <div className="stairs bg-black w-1/6 h-full"></div>
          <div className="stairs bg-black w-1/6 h-full"></div>
        </div>
      </div>
      <div ref={pageRef} className="w-screen h-screen">
        {props.children}
      </div>
    </div>
  );
};

export default Stairs;
