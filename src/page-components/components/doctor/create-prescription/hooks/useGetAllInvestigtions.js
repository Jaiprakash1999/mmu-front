import axios from "axios";
import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetAllInvestigations = () => {
  const [labInvestigations, setLabInvestigations] = useState([]);
  const [isLabInvestigationLoading, setIsLabInvestigationLoading] =
    useState(true);
  const prescriptionData = useSelector((state) => state.prescriptionData);

  const { diagnosis = [] } = prescriptionData || {};

  const getAllInvestigations = useCallback(
    async (inputValue = "") => {
      const token = localStorage.getItem("authToken");
      try {
        const res = await axios.get(
          `${REACT_APP_API_KEY}/api/v1/mmu/cortex/investigations/search`,
          {
            params: { query: inputValue, diagnosis: diagnosis[0] },
            headers: {
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "hgs",
            },
          }
        );
        setLabInvestigations(res.data?.investigations);
      } catch (error) {
        console.error(error, "error");
        toast.error(error?.response?.data?.message, {
          position: "top-center",
        });
      }
      setIsLabInvestigationLoading(false);
    },
    [diagnosis]
  );

  return {
    labInvestigations,
    isLabInvestigationLoading,
    getAllInvestigations,
  };
};

export default useGetAllInvestigations;
