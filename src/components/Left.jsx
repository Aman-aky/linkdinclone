import React from "react";
import "./Left.css";
import Left_top from "./Left_top";
import Left_bottom from "./Left_bottom";

const Left = () => {
  return (
    <>
      <div className="left">
        <Left_top></Left_top>
        <Left_bottom></Left_bottom>
      </div>
    </>
  );
};

export default Left;