import CreateUserModal from "./CreateUserModal";
import useGetAllUser from "../user-management/hooks/useGetAllUser";
import { useState } from "react";
import PrimaryButton from "../../common-components/Buttons/PrimaryButton";
import { useTranslation } from "react-i18next";
import ListLoader from "../../common-components/ListLoader";
import moment from "moment";
import AlertButton from "../../common-components/Buttons/AlertButton";
import useDeleteUser from "./hooks/useDeleteUser";
import { USER_TYPE } from "../../utils/userType";

const UsersManagement = () => {
  const { t } = useTranslation();
  const [isCreateUserModal, setIsCreateUserModal] = useState(null);
  const { allUsers, isUserLoading, getAllUsers } = useGetAllUser();
  const { onDelete, isUserDeleting } = useDeleteUser();

  const onOpenModal = (value) => {
    // setUserType(value);
    setIsCreateUserModal(value);
  };
  return (
    <div className="m-5 text-sm text-primary">
      <div className="my-5">
        <div className="flex items-center justify-between">
          <div>{t("MMU Heads")}</div>
          <div className="gap-5 flex items-center">
            <PrimaryButton
              buttonName={t("New MMU Staff")}
              onClick={() => onOpenModal("MMUSTAFF")}
            />
            <PrimaryButton
              buttonName={t("New MMU Head")}
              onClick={() => onOpenModal("MMUHEAD")}
            />
          </div>
        </div>
        <div className="mt-5 border">
          <div className="grid px-2 py-2 text-base border-b uppercase items-center grid-cols-5 bg-[#F9FAFB] text-[#6B7280]">
            <div>{t("Username")}</div>
            <div>{t("Name")}</div>
            <div>{t("Mobile Number")}</div>
            <div>{t("Role")}</div>
            <div>{t("Created At")}</div>
          </div>
          {isUserLoading ? (
            <ListLoader />
          ) : (
            <>
              {allUsers.length === 0 ? (
                <div className="p-2 flex justify-center text-red-500">
                  No Users found !
                </div>
              ) : (
                allUsers.map((user) => {
                  const {
                    id,
                    username,
                    name,
                    createdAt,
                    mobileNumber,
                    userType,
                  } = user || {};
                  return (
                    <div
                      key={id}
                      className="grid grid-cols-5 border-b items-center last:border-b-0 p-2"
                    >
                      <div>{username}</div>
                      <div>{name}</div>
                      <div>{mobileNumber}</div>
                      <div>{USER_TYPE[userType] || "--"}</div>
                      <div className="flex items-center justify-between">
                        {moment(createdAt).format("DD-MM-yyyy | hh:mm A")}
                        <AlertButton
                          buttonName={isUserDeleting ? "Deleting" : "Delete"}
                          onClick={() => onDelete(id)}
                          disabled={isUserDeleting}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </>
          )}
        </div>
      </div>
      <div></div>
      <CreateUserModal
        isCreateUserModal={isCreateUserModal}
        setIsCreateUserModal={setIsCreateUserModal}
        getAllUsers={getAllUsers}
      />
    </div>
  );
};

export default UsersManagement;
