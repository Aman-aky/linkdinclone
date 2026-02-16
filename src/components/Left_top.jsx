import React from "react";
import "./Left_Top.css";

const LeftTop = () => {
  return (
    <div className="top-card">
      <div className="card-image"></div>
      <img src="https://i.pinimg.com/474x/a6/11/b3/a611b3478f6dcee6e589e5eace4fe728.jpg"className="profile-pic"/>
      <div className="card-content">
        <h1>Aman Kumar</h1>
        <p>Full Stack Developer | React Enthusiast | Open Source</p>
      </div>
      <div class="stats">
        <div>
            <p>Profile views</p>
            <dat>52</dat>
        </div>
        <div>
            <p>Post views</p>
            <dat>100</dat>
        </div>
        <div>
            <p>Connections views</p>
            <dat>45</dat>
        </div>
      </div>

      
      
    </div>
  );
};

export default LeftTop;