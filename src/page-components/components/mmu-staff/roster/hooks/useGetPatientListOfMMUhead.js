import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { PATIENT_LIST } from "../dummyData";
const { REACT_APP_API_KEY } = process.env;

const useGetPatientListOfMMUhead = () => {
  const [patientList, setPatientList] = useState(PATIENT_LIST);
  const [isPatientListLoading, setIsPatientListLoading] = useState(false);
  const token = localStorage.getItem("authToken");

  const getPatientList = useCallback(async (headId) => {
    setIsPatientListLoading(true);
    try {
      await axios.get(`${REACT_APP_API_KEY}/api/v1/mmu/visit/search`, {
        params: { mmuHead: headId },
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "hgs",
        },
      });
      setPatientList(PATIENT_LIST);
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
