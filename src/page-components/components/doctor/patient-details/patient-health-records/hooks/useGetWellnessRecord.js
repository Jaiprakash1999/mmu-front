import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetWellnessRecord = () => {
  const [wellnessData, setWellnessData] = useState([]);
  const [isWellDataLoading, setIsWellnessDataLoading] = useState(false);
  const patientData = useSelector((state) => state.patientDetails);

  const { id } = patientData || {};
  const getWellnessRecord = useCallback(async () => {
    setIsWellnessDataLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/vital`,
        {
          params: {
            visitId: id,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      const newData = await res.data?.reverse();
      setWellnessData(newData);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
    setIsWellnessDataLoading(false);
  }, [id]);

  useEffect(() => {
    if (id !== undefined) {
      getWellnessRecord();
    }
  }, [id, getWellnessRecord]);

  return {
    wellnessData,
    isWellDataLoading,
    getWellnessRecord,
  };
};

export default useGetWellnessRecord;
