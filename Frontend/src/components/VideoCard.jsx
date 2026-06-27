import { useEffect, useRef } from "react";
import "./VideoCard.css";
import VideoActions from "./VideoAction";

export default function VideoCard({ video }) {
  const videoRef = useRef(null);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!videoRef.current) return;

      if (entry.isIntersecting) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    },
    { threshold: 0.7 }
  );

  if (videoRef.current) {
    observer.observe(videoRef.current);
  }

  return () => observer.disconnect();
}, []);

  return (
    <div className="video-container">
     <video
  ref={videoRef}
  className="video-player"
  src={`http://localhost:5000/uploads/${video.file_path}`}
  autoPlay
 controls
  playsInline
  loop
/>

      <div className="video-overlay"></div>

      <div className="video-info">
        <div className="creator">
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Creator"
          />
          <span>@ReactCreator</span>
        </div>

        <h2>{video.title}</h2>
        <p>{video.description}</p>
      </div>

      <VideoActions video={video} />
    </div>
  );
}