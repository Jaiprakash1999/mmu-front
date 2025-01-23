import React from "react";
import ListLoader from "../../common-components/ListLoader";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../../../redux-store/slice/selectedUserSlice";

const UserList = ({ mmuStaff, isMmuStaffLoading }) => {
  const dispatch = useDispatch();
  const selectedUser = useSelector((state) => state.selectedUser);

  return (
    <div style={{ boxShadow: "0px 0px 4px rgba(0,0,0,0.4)" }} className="mb-2">
      <div className="bg-[#D8E3FF] p-2 mb-2 rounded rounded-t-none ">
        Messages
      </div>
      {isMmuStaffLoading ? (
        <ListLoader />
      ) : (
        <div>
          {mmuStaff.map((staff) => {
            const { name, id } = staff || {};
            return (
              <div
                key={id}
                onClick={() => dispatch(setSelectedUser(staff))}
                className={`px-2 py-1 border-b last:border-none ${
                  id === selectedUser?.id ? "bg-[#4C6AF7] text-white" : ""
                }`}
              >
                {name}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default UserList;
