import React from "react";

import "./Scroll.css";

const Scroll = (props) => {
  return (
    <>
      <article className="Scroller">
        <div className="Scroller1">
          <img src={props.bg} />
        </div>
        <div className="Scroller2">
          <span>{props.Name}</span>
          <span className="go">{props.Name2}</span>
        </div>

        <div className="Scroller3">
          <p>{props.time}</p>

          <div className="pinHolder">
            {props.ogo && <div className="pinHold">{props.pin}</div>}

            {props.num && (
              <div className="it">
                <p>{props.no}</p>
              </div>
            )}

            <div className="hover1">{props.drop}</div>
          </div>
        </div>
      </article>
    </>
  );
};

export default Scroll;
