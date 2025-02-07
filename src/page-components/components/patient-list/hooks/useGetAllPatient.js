import axios from "axios";
import { useCallback, useEffect, useState } from "react";
const { REACT_APP_API_KEY } = process.env;

const useGetAllPatient = ({ inputValue = "" }) => {
  const [patientList, setPatientList] = useState([]);
  const [isPatientListLoading, setIsPatientListLoading] = useState(false);

  const getPatientList = useCallback(async () => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/patient/search`,
        {
          params: {
            query: inputValue,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setPatientList(res.data);
    } catch (error) {
      console.error(error, "error");
    }
    setIsPatientListLoading(false);
  }, [inputValue]);

  useEffect(() => {
    getPatientList();
  }, [getPatientList, inputValue]);

  return {
    patientList,
    getPatientList,
    isPatientListLoading,
  };
};

export default useGetAllPatient;
