import axios from "axios";
import { useCallback, useEffect, useState } from "react";
const { REACT_APP_API_KEY } = process.env;

const useGetMmuStaffList = ({ userType }) => {
  const [mmuStaff, setMmuStaff] = useState([]);
  const [isMmuStaffLoading, setIsMmuStaffLoading] = useState(false);

  const getMMUstaffList = useCallback(async () => {
    setIsMmuStaffLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/auth/user/getAll`,
        {
          params: {
            userType: userType === undefined ? undefined : [userType, "ADMIN"],
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      console.log(res.data, "users");
      setMmuStaff(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsMmuStaffLoading(false);
    }
  }, [userType]);

  useEffect(() => {
    getMMUstaffList();
  }, [getMMUstaffList, userType]);

  return {
    mmuStaff,
    isMmuStaffLoading,
  };
};

export default useGetMmuStaffList;
