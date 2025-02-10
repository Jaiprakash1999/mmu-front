import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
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
