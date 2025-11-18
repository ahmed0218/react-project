import React from "react";
import "./app.css";
const Icons = (props) => {
  return (
    <div>
      <div className="smallcards">
        <div className="text-icon">
          <div className="icon">
            <i className={props.icon}></i>
          </div>
          <h3 className="title">{props.title}</h3>
          <p className="description">{props.description}</p>
        </div>
      </div>
    </div>
  );
};

export default Icons;
