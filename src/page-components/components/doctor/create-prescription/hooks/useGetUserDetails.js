import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useGetUserDetails = () => {
  const [userDetails, setUserDetails] = useState({});
  const [isUserLoading, setIsUserLoading] = useState(false);

  const getUser = useCallback(async () => {
    const token = localStorage.getItem("authToken");
    setIsUserLoading(true);
    try {
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/auth/user/getDetails`,
        {
          params: {},
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setUserDetails(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsUserLoading(false);
    }
  }, []);

  useEffect(() => {
    getUser();
  }, [getUser]);

  return {
    isUserLoading,
    userDetails,
  };
};

export default useGetUserDetails;
