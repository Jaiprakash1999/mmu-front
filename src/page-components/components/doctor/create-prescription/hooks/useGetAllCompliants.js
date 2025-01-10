import axios from "axios";
import { useCallback, useState } from "react";

const useGetAllCompliants = () => {
  const [chiefComplaints, setChiefComplaints] = useState([]);
  const [isChiefComplaintsLoading, setIsChiefComplaintsLoading] =
    useState(true);

  const getAllChiefComplaints = useCallback(async (inputValue = "") => {
    const token = localStorage.getItem("authToken");
    try {
      const res = await axios.get(`/v2/cortex/chiefComplaint`, {
        params: { query: inputValue },
        headers: {
          Authorization: token,
          "ngrok-skip-browser-warning": "hgs",
        },
      });
      setChiefComplaints(res.data?.chiefComplaints);
    } catch (error) {
      console.error(error, "error");
    }
    setIsChiefComplaintsLoading(false);
  }, []);

  return {
    chiefComplaints,
    isChiefComplaintsLoading,
    getAllChiefComplaints,
  };
};

export default useGetAllCompliants;
