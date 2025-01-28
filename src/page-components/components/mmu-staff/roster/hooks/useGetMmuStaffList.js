import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { MMU_STAFF } from "../dummyData";
const { REACT_APP_API_KEY } = process.env;

const useGetMmuStaffList = () => {
  const [mmuStaff, setMmuStaff] = useState(MMU_STAFF);
  const [isMmuStaffLoading, setIsMmuStaffLoading] = useState(false);

  const getMMUstaffList = useCallback(async () => {
    setIsMmuStaffLoading(true);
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
      console.log(res.data, "users");
      setMmuStaff(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsMmuStaffLoading(false);
    }
  }, []);

  useEffect(() => {
    getMMUstaffList();
  }, [getMMUstaffList]);

  return {
    mmuStaff,
    isMmuStaffLoading,
  };
};

export default useGetMmuStaffList;
