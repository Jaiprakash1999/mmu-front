import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env || {};

const useCreateUser = ({
  userInfo = {},
  getAllUsers = () => {},
  setIsCreateUserModal = () => {},
  onReset = () => {},
}) => {
  const [isUserCreating, setIsUserCreating] = useState(false);
  const {
    username,
    password,
    userType,
    name,
    mobileNumber,
    email,
    age,
    signature,
    stamp,
    photo,
  } = userInfo || {};

  const onAddUser = async (method = "post") => {
    setIsUserCreating(true);
    const token = localStorage.getItem("authToken");
    try {
      await axios[method](
        `${REACT_APP_API_KEY}/api/v1/mmu/auth/user`,
        {
          username,
          password,
          // headId: id,
          userType: userType,
          name,
          mobileNumber,
          email,
          age: +age,
          signature,
          stamp,
          photo,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      getAllUsers();
      setTimeout(() => {
        setIsCreateUserModal(null);
        onReset();
      }, 1000);
    } catch (error) {
      if (error.response === undefined) {
        toast.error("Oops somthing went wrong");
      } else {
        toast.error(error?.response?.data?.message);
      }
      console.log(error, "error");
    } finally {
      setIsUserCreating(false);
    }
  };

  return {
    onAddUser,
    isUserCreating,
  };
};

export default useCreateUser;
