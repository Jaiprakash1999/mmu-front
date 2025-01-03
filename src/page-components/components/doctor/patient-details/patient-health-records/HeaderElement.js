import React from "react";
import BackArrow from "../../../../../images/back_arrow.svg";

const HeaderElement = ({
  setActiveHealthTab = () => {},
  heading = "Hi JP",
}) => {
  return (
    <div className="flex w-full mb-5">
      <div className="w-1/2">
        <button onClick={() => setActiveHealthTab("")}>
          <img src={BackArrow} alt="BackArrow" />
        </button>
      </div>
      <h1 className="text-[#2D2E33 text-base  font-medium">{heading}</h1>
    </div>
  );
};

export default HeaderElement;
