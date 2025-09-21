import img1 from "../../assets/priyanshu/1.jpg";
import img2 from "../../assets/priyanshu/2.jpg";
import img3 from "../../assets/priyanshu/3.jpg";
import img4 from "../../assets/priyanshu/4.jpg";
import img5 from "../../assets/priyanshu/5.jpg";
import img6 from "../../assets/priyanshu/6.jpg";
import img7 from "../../assets/priyanshu/7.jpg";
import img8 from "../../assets/priyanshu/8.jpg";
import img9 from "../../assets/priyanshu/9.jpg";
import img10 from "../../assets/priyanshu/10.jpg";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

const Page1 = () => {
  let imageDivRef = useRef(null);
  let imageRef = useRef(null);
  let descriptionText = `I'm Priyanshu, a passionate learner with a deep interest in technology. Currently exploring Three.js and modern web development technologies to craft creative digital experiences. I enjoy experimenting with ideas, building interactive projects, and constantly pushing my skills forward. My goal is to blend creativity with technology to make impactful and innovative web solutions.`;
  gsap.registerPlugin(ScrollTrigger);
  let imgArray = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];
  useGSAP(function () {
    gsap.to(".description span", {
      stagger: 0.04,
      opacity: 1,
      scrollTrigger: {
        trigger: ".description",
        scrub: true,
        start: "top 140%",
        end: "top -100%",
      },
    });
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        invalidateOnRefresh: true,

        start: "top 40%",
        end: "top -200%",
        anticipatePin: 1,
        onUpdate: (elem) => {
          let progress = elem.progress;
          progress = Math.floor(progress * (imgArray.length + 4));
          let imgIndex = progress - 4;
          if (imgIndex >= 0 && imgIndex < imgArray.length) {
            imageRef.current.src = imgArray[imgIndex];
          }
        },
      },
    });
  });
  return (
    <div id="page1" className="py-1 w-screen overflow-x-hidden bg-black ">
      <div
        ref={imageDivRef}
        className="absolute overflow-hidden h-[20vw] rounded-3xl w-[15vw]  top-[35vh] left-[30vw]"
      >
        <img
          ref={imageRef}
          className="h-full object-cover w-full"
          src={img10}
          alt=""
        />
      </div>
      <div className="relative font-[font2] overflow-x-hidden">
        <div className="lg:mt-[55vh] text-transparent mt-[30vh]">
          <h1 className="text-[15vw] bg-clip-text bg-linear-30 from-[#0d00ff] to-[#05fb0d] via-[#0ef3c1] text-center uppercase leading-[18vw]">
            priyanshu <br />
            khristi
          </h1>
        </div>
        <div className="lg:pl-[40%] lg:mt-20 mt-4 p-3 overflow-x-hidden">
          <p className="description text-transparent lg:text-6xl text-xl leading-tight">
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            {descriptionText.split("").map((item, index) => {
              return (
                <span
                  className="opacity-0 bg-clip-text bg-linear-60 from-[#ff0000] to-[#fb05ca] via-[#f30e1d]"
                  key={index}
                >
                  {item}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page1;
