import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env || {};

const useDeleteUser = () => {
  const [isUserDeleting, setIsUserDeleting] = useState(false);

  const onDelete = async (id) => {
    setIsUserDeleting(true);
    try {
      await axios.post(`${REACT_APP_API_KEY}/api/v1/mmu/auth/user/${id}`);
      toast.success("Patient Deleted Successfully !");
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsUserDeleting(false);
    }
  };

  return { onDelete, isUserDeleting };
};

export default useDeleteUser;
