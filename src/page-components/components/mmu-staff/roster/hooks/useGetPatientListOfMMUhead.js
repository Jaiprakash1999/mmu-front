import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { PATIENT_LIST } from "../dummyData";
const { REACT_APP_API_KEY } = process.env;

const useGetPatientListOfMMUhead = () => {
  const [patientList, setPatientList] = useState(PATIENT_LIST);
  const [isPatientListLoading, setIsPatientListLoading] = useState(false);

  const getPatientList = useCallback(async () => {
    setIsPatientListLoading(true);
    try {
      await axios.get(`${REACT_APP_API_KEY}/`);
      setPatientList(PATIENT_LIST);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsPatientListLoading(false);
    }
  }, []);

  useEffect(() => {
    getPatientList();
  }, [getPatientList]);

  return {
    patientList,
    isPatientListLoading,
  };
};

export default useGetPatientListOfMMUhead;
