import React, { useState } from "react";
// import backArrow from "../../../../images/back_arrow.svg";
import CommunicationSidebar from "./CommunicationSidebar";
import MessageBox from "./MessageBox";
import useGetMmuStaffList from "../mmu-staff/roster/hooks/useGetMmuStaffList";

const Communication = () => {
  const { mmuStaff, isMmuStaffLoading } = useGetMmuStaffList();
  const [activeSideBar, setActiveSideBar] = useState("");

  return (
    <div className="p-5">
      <div className="flex w-full relative">
        <div className="fixed w-[23%]">
          <CommunicationSidebar
            mmuStaff={mmuStaff}
            isMmuStaffLoading={isMmuStaffLoading}
          />
        </div>
        <div className="ml-auto w-[70%]">
          <MessageBox />
        </div>
      </div>
    </div>
  );
};

export default Communication;
