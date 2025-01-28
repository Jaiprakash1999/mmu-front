import React, { useState } from "react";
import CommunicationSidebar from "./CommunicationSidebar";
import MessageBox from "./MessageBox";
import useGetMmuStaffList from "../mmu-staff/roster/hooks/useGetMmuStaffList";
import GenerateNotifications from "./GenerateNotifications";
import Notifications from "./Notifications";

const Communication = () => {
  const { mmuStaff, isMmuStaffLoading } = useGetMmuStaffList({
    userType: undefined,
  });
  const [activeSideBar, setActiveSideBar] = useState("notifications");

  return (
    <div className="p-5">
      <div className="flex w-full relative">
        <div className="fixed w-[23%]">
          <CommunicationSidebar
            mmuStaff={mmuStaff}
            isMmuStaffLoading={isMmuStaffLoading}
            setActiveSideBar={setActiveSideBar}
            activeSideBar={activeSideBar}
          />
        </div>
        <div className="ml-auto w-[73%]">
          {activeSideBar === "user_list" && <MessageBox />}
          {activeSideBar === "generate_notifications" && (
            <GenerateNotifications setActiveSideBar={setActiveSideBar} />
          )}
          {activeSideBar === "notifications" && <Notifications />}
        </div>
      </div>
    </div>
  );
};

export default Communication;
