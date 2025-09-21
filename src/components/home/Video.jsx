const Video = () => {
  return (
    <div className="w-full h-full relative">
        <video className="w-full h-full object-cover" src="/video.mp4" autoPlay loop muted></video>
    </div>
  )
}

export default Video