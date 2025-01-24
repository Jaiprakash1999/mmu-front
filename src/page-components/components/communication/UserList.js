import React from "react";
import ListLoader from "../../common-components/ListLoader";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../../../redux-store/slice/selectedUserSlice";
import gray_user from "../../../images/gray_user.svg";
import blue_user from "../../../images/blue_user.svg";

const UserList = ({ mmuStaff, isMmuStaffLoading }) => {
  const dispatch = useDispatch();
  const selectedUser = useSelector((state) => state.selectedUser);

  return (
    <div className="mb-2">
      <div className="mb-2  rounded-t-none ">Messages</div>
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
                className={`px-2 py-2 my-1 flex items-center gap-3 rounded-md ${
                  id === selectedUser?.id
                    ? "bg-[#E7EBFF] text-[#4C6AF7]"
                    : "text-secondary"
                }`}
              >
                <img
                  src={id === selectedUser?.id ? blue_user : gray_user}
                  alt="user"
                  height={24}
                  width={24}
                />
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
