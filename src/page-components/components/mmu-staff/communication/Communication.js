import React from "react";
import backArrow from "../../../../images/back_arrow.svg";
import CommunicationSidebar from "./CommunicationSidebar";
import MessageBox from "./MessageBox";

const Communication = ({ setActiveComponent = () => {} }) => {
  return (
    <div className="p-5">
      <div className="flex mb-5 justify-between">
        <button onClick={() => setActiveComponent("staff")}>
          <img src={backArrow} alt="backArrow" />
        </button>
        <h1 className="">Messaging & Notifications</h1>
      </div>
      <div className="flex w-full relative">
        <div className="fixed w-[20%]">
          <CommunicationSidebar />
        </div>
        <div className="ml-auto w-[70%]">
          <MessageBox />
        </div>
      </div>
    </div>
  );
};

export default Communication;
