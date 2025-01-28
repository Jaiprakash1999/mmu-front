import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const { REACT_APP_API_KEY } = process.env;

const useGetAvailableRecord = () => {
  const patientData = useSelector((state) => state.patientDetails);
  const { patientId } = patientData || {};

  const [prescriptionData, setPrescriptionData] = useState([]);
  const [vitalData, setVitalData] = useState([]);

  const [isRecordLoading, setIsRecordLoading] = useState(false);

  const getAvailableRecord = useCallback(async () => {
    const vitalAPI = `${REACT_APP_API_KEY}/api/v1/mmu/records/vital`;
    const prescriptionAPI = `${REACT_APP_API_KEY}/api/v1/mmu/records/prescription`;

    setIsRecordLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const [vitalResponse, prescriptionResponse] = await Promise.all([
        axios.get(vitalAPI, {
          params: {
            // visitId: id,
            patientId: patientId,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }),
        axios.get(prescriptionAPI, {
          params: {
            patientId: patientId,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }),
      ]);
      setPrescriptionData(prescriptionResponse.data);
      setVitalData(vitalResponse.data);

      console.log(vitalResponse, ",jsahdkaufuskjfydcg");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
    setIsRecordLoading(false);
  }, [patientId]);

  useEffect(() => {
    if (patientId !== undefined) {
      getAvailableRecord();
    }
  }, [patientId, getAvailableRecord]);

  return {
    prescriptionData,
    vitalData,
    isRecordLoading,
    getAvailableRecord,
  };
};

export default useGetAvailableRecord;
