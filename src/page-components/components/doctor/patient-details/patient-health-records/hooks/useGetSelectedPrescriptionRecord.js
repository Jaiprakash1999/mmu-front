import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetSelectedPrescriptionRecord = ({
  setIsSelectedRecord = () => {},
}) => {
  const [isPrescriptionLoading, setIsPrescriptionLoading] = useState(false);
  const [selectedPrescriptionData, setSelectedPrescriptionData] = useState({});

  const getSelectedPrescription = async (id) => {
    setIsPrescriptionLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/prescription/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setSelectedPrescriptionData(res.data);
      setIsSelectedRecord(true);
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
    setIsPrescriptionLoading(false);
  };
  return {
    selectedPrescriptionData,
    getSelectedPrescription,
    isPrescriptionLoading,
  };
};

export default useGetSelectedPrescriptionRecord;
