import React from "react";
import UserList from "./UserList";

const CommunicationSidebar = ({
  setActiveSideBar = () => {},
  mmuStaff = [],
  isMmuStaffLoading = false,
}) => {
  return (
    <div
      style={{ boxShadow: "0px 0px 2px rgba(0,0,0,0.4)" }}
      className="h-[90vh] overflow-y-scroll"
    >
      <div className="p-5">
        <div className="text-sm">
          <button
            className="w-full text-start"
            onClick={() => setActiveSideBar("user_list")}
          >
            <UserList
              mmuStaff={mmuStaff}
              isMmuStaffLoading={isMmuStaffLoading}
            />
          </button>
          <div className="bg-[#D8E3FF] p-2 mb-2 rounded">
            <button onClick={() => setActiveSideBar("notifications")}>
              Notifications Inbox
            </button>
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
