/* eslint-disable react/prop-types */
const ProjectCard = ({image,link,title}) => {
  return (
    <div className="card sm:w-[47vw] sm:h-[50vh] w-[97vw] h-[80vh] relative  inline-block overflow-hidden hover:rounded-[40px] transition-all cursor-pointer" onClick={()=>window.open(link)}>
      <div className="image w-full h-full overflow-hidden">
        <img
          className="w-full h-full object-conver"
          src={image}
          alt=""
        />
      </div>
      <div className="hover:opacity-100 opacity-0  name absolute  top-0 left-0 w-full h-full bg-black/50 transition-all">
        <h1 className=" absolute top-[50%] left-[50%] font-semibold border-2 text-[3vw] inline-block rounded-full px-[2vw] text-center translate-[-50%]">
          {title}
        </h1>
      </div>
    </div>
  );
};

export default ProjectCard;
