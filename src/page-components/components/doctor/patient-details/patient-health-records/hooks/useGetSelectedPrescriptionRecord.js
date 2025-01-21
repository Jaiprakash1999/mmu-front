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
      toast.error(error?.response?.data?.message);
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
