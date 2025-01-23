import React from "react";
import UserList from "./UserList";

const CommunicationSidebar = ({ mmuStaff = [], isMmuStaffLoading = false }) => {
  return (
    <div
      style={{ boxShadow: "0px 0px 4px rgba(0,0,0,0.2)" }}
      className="h-[84vh] overflow-y-scroll"
    >
      <div className="p-5">
        <div className="text-sm">
          <UserList mmuStaff={mmuStaff} isMmuStaffLoading={isMmuStaffLoading} />
          <div className="bg-[#D8E3FF] p-2 mb-2 rounded">
            Notifications Inbox
          </div>
          <div className="bg-[#D8E3FF] p-2 mb-2 rounded">
            Sent Notifications
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunicationSidebar;
