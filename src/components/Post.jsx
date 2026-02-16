import React from "react";
import "./Post.css";
import {
  ImagePlus,
  Video,
  Calendar1,
  AppWindow
} from "lucide-react";

const Post = () => {
  return (
    <>
      <div className="post">
        <div className="post-top">
          <div className="u"><img src="https://i.pinimg.com/474x/a6/11/b3/a611b3478f6dcee6e589e5eace4fe728.jpg"className="profile-pic"/></div>
          <input type="text" placeholder="Start a Post" />
          <button className="btn">Post</button>
        </div>
        <div className="post-bottom">
          <div className="Photo">
             <ImagePlus className="ii"></ImagePlus>
             <p>Photo</p>
          </div>
          <div className="Video">
             <Video className="iv"></Video>
             <p>Video</p>
          </div>
          <div className="Event">
             <Calendar1 className="ie"></Calendar1>
             <p>Event</p>
          </div>
          <div className="Post">
             <AppWindow className="ie"></AppWindow>
             <p>Posts</p>
          </div>
          
        </div>
      </div> 
    </>
  );
};

export default Post;