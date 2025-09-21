import Video from "./Video";

const HomeTop = () => {
  return (
    <div className="main flex justify-center items-center flex-col gap-[1vh]">
      <div className="leading-[5vw] flex justify-center items-center gap-[2vw] font-bold text-[5.5vw] uppercase font-[font1]">
        khristi
      </div>
      <div className="leading-[5vw] flex justify-center items-center gap-[0vw] font-bold text-[5.5vw] uppercase font-[font1]">
        pri{" "}
        <div className="w-[10vw] rounded-full overflow-hidden">
          <Video />
        </div>
        yanshu
      </div>
      <div className="leading-[5vw] flex justify-center items-center gap-[2vw] font-bold text-[5.5vw] uppercase font-[font1]">
        harishbhai
      </div>
    </div>
  );
};

export default HomeTop;
