import axios from "axios";
import { useCallback, useState } from "react";

const { REACT_APP_API_KEY } = process.env;

const useGetPatientListOfMMUhead = () => {
  const [patientList, setPatientList] = useState([]);
  const [isPatientListLoading, setIsPatientListLoading] = useState(false);

  const getPatientList = useCallback(async (headId) => {
    setIsPatientListLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/visit/search`,
        {
          params: { mmuHead: headId },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setPatientList(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsPatientListLoading(false);
    }
  }, []);

  return {
    patientList,
    isPatientListLoading,
    getPatientList,
  };
};

export default useGetPatientListOfMMUhead;
