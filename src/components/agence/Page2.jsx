import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import img1 from "../../assets/priyanshu/1.jpg";

const Page2 = () => {
  useGSAP(function(){
    let page2tl = gsap.timeline();
      page2tl.to("#page2", {
        backgroundColor: "white",
        scrollTrigger: {
          trigger: "#page2",
          start: "top 160%",
          end: "top 130%",
          scrub: true,
        },
      });
      page2tl.to(
        "#marquee",
        {
          opacity: 1,
          scrollTrigger: {
            trigger: "#page2",
            start: "top 160%",
            end: "top 130%",
            scrub: true,
          },
        },
        "+=2"
      );
      page2tl.from("#page2 .image img", {
        y: "100%",
  
        scrollTrigger: {
          trigger: "#page2",
          start: "top 150%",
          end: "top 190%",
          scrub: true,
          pin: "#page2",
        },
      });
  })
  return (
    <div
        id="page2"
        className="min-h-screen py-[10vh] bg-black relative flex items-center justify-center"
      >
        <div
          id="marquee"
          className="opacity-0 absolute w-screen flex flex-col gap-[2vh] overflow-x-hidden z-10 "
        >
          <div className="left w-fit rounded-lg px-[10vw] leading-none  text-transparent font-semibold  uppercase">
            <h1 className="bg-clip-text bg-linear-90 from-[#010108] to-[#05fbf3] via-[#0B0BB8] text-[7vw]">
              priyanshu khristi
            </h1>
          </div>
          <div className="right w-fit rounded-lg text-transparent px-[10vw] leading-none font-semibold text-[7vw] uppercase">
            <h1 className="bg-clip-text bg-linear-90 from-[#010108] to-[#05fbf3] via-[#0B0BB8] text-[7vw]">
              {" "}
              a web developer
            </h1>
          </div>
        </div>
        <div className="image  rounded-2xl w-[350px] h-[90vh] overflow-hidden">
          <img src={img1} alt="" className="w-full h-full object-cover" />
        </div>
      </div>
  )
}

export default Page2