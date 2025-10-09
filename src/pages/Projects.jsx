import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Footer from "../components/projects/Footer";
import obys from "../assets/obys.png";
import planets from "../assets/planets.png";
import gms from "../assets/gms.png";
import chatlify from "../assets/chatlify.png";
import linkedin from "../assets/linkedin.png";
import music from "../assets/music.png";
import portfolio from "../assets/portfolio.png";
import food from "../assets/food_delivery.png";
import sifra from "../assets/sifra.png";
import ochi from "../assets/ochi.png";
import gpt from "../assets/gpt.png";
import cards from "../assets/cards.png";
import refokus from "../assets/refokus.png";
import ProjectCard from "../components/projects/ProjectCard";
import { useEffect } from "react";
const Projects = () => {
  let projects = [
    {
      name: "Obys Agency",
      link: "https://github.com/Pkhristi-devloper/Obys-Agency",
      image: obys,
    },
    {
      name: "Planets",
      link: "https://github.com/Pkhristi-devloper/Planets",
      image: planets,
    },
    {
      name: "Gym Management System",
      link: "https://github.com/Pkhristi-devloper/Gym-Management-System",
      image: gms,
    },
    {
      name: "Chatlify",
      link: "https://github.com/Pkhristi-devloper/Chatify",
      image: chatlify,
    },
    {
      name: "LinkedIn clone",
      link: "https://github.com/Pkhristi-devloper/LinkedIn",
      image: linkedin,
    },
    {
      name: "Music Player",
      link: "https://github.com/Pkhristi-devloper/music-Player",
      image: music,
    },
    {
      name: "Personal Portfolio",
      link: "https://github.com/Pkhristi-devloper/Personal-Portfolio-Basic-",
      image: portfolio,
    },
    {
      name: "Food Delivery",
      link: "https://github.com/Pkhristi-devloper/Food-Delivery_E-Commerce",
      image: food,
    },
    {
      name: "Sifra 2.0",
      link: "https://github.com/Pkhristi-devloper/Sifra-2.-O",
      image: sifra,
    },
    {
      name: "Ochi Eye Design",
      link: "https://github.com/Pkhristi-devloper/Ochi-Eye-Opening-Animation",
      image: ochi,
    },
    {
      name: "Chatgpt - AI Model",
      link: "https://github.com/Pkhristi-devloper/Chatgpt--Own-AI-Model",
      image: gpt,
    },
    {
      name: "Dragging Cards",
      link: "https://github.com/Pkhristi-devloper/Dragging-cards",
      image: cards,
    },
    {
      name: "Refokus Clone",
      link: "https://github.com/Pkhristi-devloper/Refokus-Clone",
      image: refokus,
    },
  ];
//     useEffect(() => {
//   const hasReloaded = sessionStorage.getItem("hasReloaded");
//   if (!hasReloaded) {
//     sessionStorage.setItem("hasReloaded", "true");
//     window.location.reload();
//   }
// }, []);

  gsap.registerPlugin(ScrollTrigger);
  useGSAP(() => {
    gsap.utils.toArray(".huihui").forEach((card) => {
      gsap.fromTo(
        card,
        { height: "100px" },
        {
          height: "60vh",
          scrollTrigger: {
            trigger: card,
            start: "top 60%",
            end: "top 10%",
            scrub: 1.1,
          },
        }
      );
    });
  });

  return (
    <div className="w-screen min-h-screen overflow-x-hidden pt-[10vh]">
      <h1 className="mt-[15vh] text-[7vw] uppercase font-bold text-center leading-none">
        projects
      </h1>
      <div className="hui w-screen min-h-[100vh] flex  justify-center gap-[2vw] overflow-hidden flex-wrap mt-[10vh]">
        {projects.map((item, idx) => {
          return (
            <div
              key={idx}
              className="huihui sm:w-[47vw] w-[97vw] h-[60vh] relative  inline-block overflow-hidden hover:rounded-[40px] transition-all cursor-pointer"
            >
              <ProjectCard
                image={item.image}
                link={item.link}
                title={item.name}
              />
            </div>
          );
        })}
      </div>

      <Footer />
    </div>
  );
};

export default Projects;
