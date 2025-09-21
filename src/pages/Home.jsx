import HomeBottom from "../components/home/HomeBottom"
import HomeTop from "../components/home/HomeTop"
import Video from "../components/home/Video"

const Home = () => {
  return (
    <div className="w-screen h-screen overflow-x-hidden">
      <div className="w-screen h-screen fixed">
        <Video />
      </div>
      <div className="relative z-10 text-white flex flex-col justify-between h-screen py-[5vh] items-center w-screen overflow-x-hidden">
        <HomeTop />
        <HomeBottom />
      </div>
    </div>
  )
}

export default Home