import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetAllDrug = () => {
  const [drugList, setDrugList] = useState([]);
  const [isDrugListLoading, setIsDrugListLoading] = useState(false);

  const prescriptionData = useSelector((state) => state.prescriptionData);
  const { diagnosis = [] } = prescriptionData || {};

  const getAllDrugList = useCallback(
    async (inputValue = "") => {
      setIsDrugListLoading(true);
      const token = localStorage.getItem("authToken");
      try {
        const resp = await axios.get(
          `${REACT_APP_API_KEY}/api/v1/mmu/cortex/medications/search`,
          {
            params: {
              query: inputValue,
              diagnosis: diagnosis[0],
            },
            headers: {
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "hgs",
            },
          }
        );
        setDrugList(resp.data?.medications);
      } catch (error) {
        console.log(error, "error");
        toast.error(error?.response?.data?.message);
      }
      setIsDrugListLoading(false);
    },
    [diagnosis]
  );

  return {
    isDrugListLoading,
    drugList,
    getAllDrugList,
  };
};
export default useGetAllDrug;
