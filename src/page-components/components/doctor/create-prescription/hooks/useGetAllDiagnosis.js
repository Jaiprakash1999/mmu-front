import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
const { REACT_APP_API_KEY } = process.env;

const useGetAllDiagnosis = () => {
  const [differentialDiagnosis, setDifferentialDiagnosis] = useState([]);
  const [isdiagnosisLoading, setIsDiagnoisLoading] = useState(true);
  const prescriptionData = useSelector((state) => state.prescriptionData);

  const { chiefComplaint } = prescriptionData || {};

  const getAllDiagnosis = useCallback(
    async (inputValue = "") => {
      const token = localStorage.getItem("authToken");
      try {
        const res = await axios.get(
          `${REACT_APP_API_KEY}/api/v1/mmu/cortex/diagnosis/search`,
          {
            params: { query: inputValue, symptom: chiefComplaint },
            headers: {
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "hgs",
            },
          }
        );
        setDifferentialDiagnosis(res.data?.diagnosis);
      } catch (error) {
        console.error(error, "error");
      }
      setIsDiagnoisLoading(false);
    },
    [chiefComplaint]
  );

  return {
    differentialDiagnosis,
    isdiagnosisLoading,
    getAllDiagnosis,
  };
};

export default useGetAllDiagnosis;
