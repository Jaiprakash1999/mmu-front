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
      await axios.get(`${REACT_APP_API_KEY}/`);
      setMmuStaff(MMU_STAFF);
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
