import { useState } from "react";
import { FaHeart, FaRegCommentDots, FaBookmark } from "react-icons/fa";
import { motion } from "framer-motion";
import CommentModal from "./CommentModal";
import API from "../api/axios";

export default function VideoActions({ video }) {

  const [likes, setLikes] = useState(video.like_count);
  const [liked, setLiked] = useState(false);
  const [open,setOpen]=useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const likeVideo = async () => {

    if (liked) return;

    // Update UI instantly
    setLiked(true);
    setLikes(prev => prev + 1);

    try {
      await API.post(`/videos/${video.id}/like`);
    } catch (err) {
      console.log(err);

      // Rollback if API fails
      setLiked(false);
      setLikes(prev => prev - 1);
    }

  };
  const bookmarkVideo = async () => {

  if (bookmarked) return;

  setBookmarked(true);

  try {

    await API.post(`/videos/${video.id}/bookmark`);

  } catch (err) {

    console.log(err);

    setBookmarked(false);

  }

};

  return (
    <>

    <div className="video-actions">

      <motion.div
        className="action"
       whileTap={{
    scale:1.4,
    rotate:-15
}}
        onClick={likeVideo}
      >

        <FaHeart
          color={liked ? "red" : "white"}
        />

        <span>{likes}</span>

      </motion.div>

      <motion.div
className="action"
whileTap={{
    scale:1.4,
    rotate:-15
}}
onClick={()=>setOpen(true)}
>

        <FaRegCommentDots />

        <span>Comments</span>

      </motion.div>

      <motion.div
  className="action"
  whileTap={{
    scale:1.4,
    rotate:-15
}}
  onClick={bookmarkVideo}
>

  <FaBookmark
    color={bookmarked ? "#FFD700" : "white"}
  />

</motion.div>

    </div>
    <CommentModal

videoId={video.id}

open={open}

onClose={()=>setOpen(false)}

/>
</>

  );

}