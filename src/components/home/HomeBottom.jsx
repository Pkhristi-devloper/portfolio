import { Link } from "react-router-dom";

const HomeBottom = () => {
  return (
    <div className="flex justify-center items-center gap-[1vw] font-[font2]">
      <Link className="px-[2vw] rounded-full hover:text-[#D3FD50] hover:border-[#D3FD50] border-2 border-white" to="/projects">
        <div className="text-[4vw] mx-[2vw] uppercase rounded-full flex items-center justify-center text-center leading-[4vw] hover:text-[#D3FD50] " >
          Projects
        </div>
      </Link>
      <Link className="px-[2vw] rounded-full hover:text-[#D3FD50] hover:border-[#D3FD50] border-2 border-white" to="/agence">
        <div className="text-[4vw] mx-[2vw] uppercase rounded-full flex items-center justify-center text-center leading-[4vw] hover:text-[#D3FD50] " >
          About
        </div>
      </Link>
    </div>
  );
};

export default HomeBottom;
