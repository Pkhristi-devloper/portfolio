import "./Page3.css";

import img1 from "../../assets/skills/1.png";
import img2 from "../../assets/skills/2.png";
import img3 from "../../assets/skills/3.jpg";
import img4 from "../../assets/skills/4.jpg";
import img5 from "../../assets/skills/5.jpg";
import img6 from "../../assets/skills/6.png";
import img7 from "../../assets/skills/7.png";
import img8 from "../../assets/skills/8.png";
import img9 from "../../assets/skills/9.png";
import img10 from "../../assets/skills/10.png";
import img11 from "../../assets/skills/11.png";
import { useState } from "react";

const Page3 = () => {
  const [showImg, setshowImg] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  let skills = [
    {
      name: "HTML",
      image: img1,
    },
    {
      name: "CSS",
      image: img2,
    },
    {
      name: "Tailwind CSS",
      image: img3,
    },
    {
      name: "JavaScript",
      image: img4,
    },
    {
      name: "React.js",
      image: img5,
    },
    {
      name: "MongoDB",
      image: img6,
    },
    {
      name: "Nodejs",
      image: img7,
    },
    {
      name: "Express.js",
      image: img8,
    },
    {
      name: "Three.js",
      image: img9,
    },
    {
      name: "GLSL",
      image: img10,
    },
    {
      name: "Gsap",
      image: img11,
    },
  ];
  return (
    <div className="min-h-screen w-screen bg-white text-black">
      <h1 className="text-[5vw] ml-[5vw] font-semibold uppercase">
        I&apos;m good At
      </h1>

      <div
        onMouseEnter={() => setshowImg(true)}
        onMouseLeave={() => setshowImg(false)}
        className="flex flex-col w-screen h-fit relative"
      >
        {skills.map((skill, index) => {
          return (
            <div
              onMouseEnter={() => setImgIdx(index)}
              className="skill-box w-screen h-fit px-[1vw] py-[1vh] border-t-[1px] cursor-pointer transition-all"
              key={index}
            >
              <span className="text-[2vw] font-bold">{skill.name}</span>
            </div>
          );
        })}
        {showImg && <div className="absolute top-[20%] left-[30%] z-10 bg-white w-[350px] h-[350px] overflow-hidden flex items-center justify-center">
          {skills.map((skill, index) => (
            <img
              key={index}
              src={skill.image}
              alt=""
              className={`image-slide ${index === imgIdx ? "active" : ""}`}
            />
          ))}
        </div>}
      </div>
    </div>
  );
};

export default Page3;
