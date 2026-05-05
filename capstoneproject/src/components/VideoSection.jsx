import video from "../assets/video.mp4";

const VideoSection = () => {
  return (
    <section className="video-section">
      <video autoPlay muted loop>
        <source src={video} type="video/mp4" />
      </video>
    </section>
  );
};

export default VideoSection;