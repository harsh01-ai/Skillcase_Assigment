import { useEffect, useState } from "react";
import API from "../api/axios";
import VideoCard from "../components/VideoCard";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [videos, setVideos] = useState([]);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();
  useEffect(() => {
    getVideos();
  }, []);
const logout = () => {
  localStorage.removeItem("token");
  navigate("/login");
};
  const getVideos = async () => {

  try {

    const { data } = await API.get("/videos");

    setVideos(data);

  } catch (err) {

    console.log(err);

  } finally {

    setLoading(false);

  }

};
if (loading) {

  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        background: "black",
        fontSize: "24px",
      }}
    >
      Loading...
    </div>

  );

}

 return (
  <div className="home">

    <button className="logout-btn" onClick={logout}>
      Logout
    </button>

    <div className="feed">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>

  </div>
);
}