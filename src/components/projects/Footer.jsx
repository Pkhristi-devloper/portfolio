import { FaGithub } from "react-icons/fa6";
import { CiLinkedin } from "react-icons/ci";
import { CgMail } from "react-icons/cg";

const Footer = () => {
  return (
    <div className="w-screen h-[40vh] bg-black">
      <h1 className="mt-[10vh] font-semibold text-[5vw] uppercase text-center">Connect me on </h1>
      <div className=" flex gap-[1vw] w-screen items-center justify-center">
        <div className="w-fit h-fit p-[10px] border-2 rounded-full cursor-pointer" onClick={()=>window.open("https://github.com/Pkhristi-devloper")}><FaGithub className="w-[40px] h-[40px]" /></div>
        <div className="w-fit h-fit p-[10px] border-2 rounded-full cursor-pointer" onClick={()=>window.open("www.linkedin.com/in/priyanshu-khristi-5419262b6")}><CiLinkedin className="w-[40px] h-[40px]" /></div>
        <div
  className="w-fit h-fit p-[10px] border-2 rounded-full cursor-pointer"
  onClick={() =>
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=pr27081403@gmail.com",
      "_blank"
    )
  }
>
  <CgMail className="w-[40px] h-[40px]" />
</div>

      </div>
    </div>
  );
};

export default Footer;
