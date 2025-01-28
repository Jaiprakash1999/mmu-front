import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
const { REACT_APP_API_KEY } = process.env;

const useGetPrescription = () => {
  const patientData = useSelector((state) => state.patientDetails);
  const { patientId } = patientData || {};

  const [prescriptionData, setPrescriptionData] = useState([]);
  const [isPrescrLoading, setIsPrescLoading] = useState(false);

  const getPrescription = useCallback(async () => {
    setIsPrescLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/prescription`,
        {
          params: {
            patientId: patientId,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setPrescriptionData(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsPrescLoading(false);
    }
  }, [patientId]);

  useEffect(() => {
    if (patientId !== undefined) {
      getPrescription();
    }
  }, [patientId, getPrescription]);

  return {
    prescriptionData,
    isPrescrLoading,
    getPrescription,
  };
};

export default useGetPrescription;
