import axios from "axios";
import { useCallback, useEffect, useState } from "react";
const { REACT_APP_API_KEY } = process.env;

const useGetAllUser = () => {
  const [allUsers, setAllUser] = useState([]);
  const [isUserLoading, setIsUserLoading] = useState(false);

  const getAllUsers = useCallback(async () => {
    setIsUserLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/auth/user/getAll`,
        {
          params: {},
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setAllUser(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsUserLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllUsers();
  }, [getAllUsers]);

  return {
    allUsers,
    isUserLoading,
    getAllUsers,
  };
};

export default useGetAllUser;
