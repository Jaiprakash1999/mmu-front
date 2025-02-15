import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetScreeningRecord = () => {
  const [screeninData, setScreeningData] = useState([]);
  const [isScreeningDataLoading, setIsScreeningDataLoading] = useState(false);
  const patientData = useSelector((state) => state.patientDetails);

  const { patientId } = patientData || {};
  const getScreeningData = useCallback(async () => {
    setIsScreeningDataLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/screening-form/${patientId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      const newData = await res.data?.reverse();
      setScreeningData(newData);
    } catch (error) {
      console.error(error, "error");
      const errorMessage = error.response?.data?.message;
      if (!error.response) {
        toast.error("Oops, something went wrong");
      } else {
        const messageContent = Array.isArray(errorMessage) ? (
          <ul className="ms-2 list-disc">
            {errorMessage.map((msg, index) => (
              <li key={index}>{msg}</li>
            ))}
          </ul>
        ) : (
          errorMessage || "An unknown error occurred"
        );
        toast.error(messageContent);
      }
    }
    setIsScreeningDataLoading(false);
  }, [patientId]);

  useEffect(() => {
    if (patientId !== undefined) {
      getScreeningData();
    }
  }, [patientId, getScreeningData]);

  return {
    screeninData,
    isScreeningDataLoading,
    getScreeningData,
  };
};

export default useGetScreeningRecord;
