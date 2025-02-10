import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env || {};

const useCreateUser = ({
  userInfo = {},
  getAllUsers = () => {},
  onReset = () => {},
  onCloseModal = () => {},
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
    id,
  } = userInfo || {};

  const onAddUser = async (method = "post") => {
    setIsUserCreating(true);
    const token = localStorage.getItem("authToken");
    let api = `api/v1/mmu/auth/user`;
    if (method === "put") {
      api = `api/v1/mmu/auth/user/${id}`;
    }
    try {
      await axios[method](
        `${REACT_APP_API_KEY}/${api}`,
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
        onCloseModal();
        onReset();
      }, 1000);
    } catch (error) {
      if (error.response === undefined) {
        toast.error("Oops somthing went wrong");
      } else {
        toast.error(
          Array.isArray(error?.response?.data?.message)
            ? error?.response?.data?.message.map((item) => item)
            : error?.response?.data?.message
        );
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
