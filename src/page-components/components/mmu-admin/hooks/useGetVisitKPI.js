import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env || {};

const useGetVisitKPI = ({ selectedFilter = {} }) => {
  const [visitKPIdata, setVisitKPIdata] = useState([]);
  const [isVisitKPIloading, setIsVisitKPIloading] = useState(false);

  const getVisitKPI = useCallback(async () => {
    const token = localStorage.getItem("authToken");
    setIsVisitKPIloading(true);
    try {
      const res = await axios.get(`${REACT_APP_API_KEY}/api/v1/mmu/visit/kpi`, {
        params: {
          state: selectedFilter.state,
          district: selectedFilter.district,
          tehsil: selectedFilter.tehshil,
          startDate: selectedFilter.startDate,
          endDate: selectedFilter.endDate,
          mondal: selectedFilter.mondal,
        },
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "hgs",
        },
      });
      setVisitKPIdata(res.data);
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
      setIsVisitKPIloading(false);
    }
  }, [
    selectedFilter.state,
    selectedFilter.district,
    selectedFilter.tehshil,
    selectedFilter.startDate,
    selectedFilter.endDate,
    selectedFilter.mondal,
  ]);

  useEffect(() => {
    getVisitKPI();
  }, [
    getVisitKPI,
    selectedFilter.state,
    selectedFilter.district,
    selectedFilter.tehshil,
    selectedFilter.startDate,
    selectedFilter.endDate,
    selectedFilter.mondal,
  ]);

  return {
    isVisitKPIloading,
    visitKPIdata,
  };
};

export default useGetVisitKPI;
