import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env || {};

const useDeleteUser = ({ getAllUsers }) => {
  const [isUserDeleting, setIsUserDeleting] = useState(false);

  const onDelete = async (id) => {
    const token = localStorage.getItem("authToken");
    setIsUserDeleting(true);
    try {
      await axios.delete(`${REACT_APP_API_KEY}/api/v1/mmu/auth/user/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "hgs",
        },
      });
      toast.success("User Deleted Successfully !");
      setTimeout(() => {
        getAllUsers();
      }, 500);
    } catch (error) {
      console.log(error, "error");
      if (error.response === undefined) {
        toast.error("Oops somthing went wrong");
      } else {
        toast.error(error?.response?.data?.message);
      }
    } finally {
      setIsUserDeleting(false);
    }
  };

  return { onDelete, isUserDeleting };
};

export default useDeleteUser;
