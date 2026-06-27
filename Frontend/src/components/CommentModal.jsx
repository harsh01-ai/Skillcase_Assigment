import { useEffect, useState } from "react";
import API from "../api/axios";
import "./CommentModal.css";

export default function CommentModal({
    videoId,
    open,
    onClose,
}) {

    const [comments, setComments] = useState([]);
    const [text, setText] = useState("");

    useEffect(() => {

        if(open){
            loadComments();
        }

    }, [open]);

    const loadComments = async () => {

        try{

            const {data}=await API.get(`/videos/${videoId}/comments`);

            setComments(data);

        }

        catch(err){

            console.log(err);

        }

    };

    const sendComment = async () => {

        if(text==="") return;

        try{

            await API.post(`/videos/${videoId}/comment`,{

                content:text,

            });

            setText("");

            loadComments();

        }

        catch(err){

            console.log(err);

        }

    };

    if(!open) return null;

    return(

        <div className="modal">

            <div className="sheet">

                <h2>Comments</h2>

                <div className="comment-list">

                    {

                        comments.map(comment=>(

                            <div
                            className="comment"
                            key={comment.id}
                            >

                                <b>{comment.name}</b>

                                <p>{comment.content}</p>

                            </div>

                        ))

                    }

                </div>

                <div className="bottom">

                    <input

                    value={text}

                    onChange={(e)=>setText(e.target.value)}

                    placeholder="Write a comment"

                    />

                    <button onClick={sendComment}>

                        Send

                    </button>

                </div>

                <button
                className="close"
                onClick={onClose}
                >

                    Close

                </button>

            </div>

        </div>

    )

}