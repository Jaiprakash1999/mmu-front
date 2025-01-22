import axios from "axios";
import { useCallback, useEffect, useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useGetVisitKPI = ({ selectedFilter = {} }) => {
  const [visitKPIdata, setVisitKPIdata] = useState([]);
  const [isVisitKPIloading, setIsVisitKPIloading] = useState(false);

  const token = localStorage.getItem("authToken");

  const getVisitKPI = useCallback(async () => {
    setIsVisitKPIloading(true);
    try {
      const res = await axios.get(`${REACT_APP_API_KEY}/api/v1/mmu/visit/kpi`, {
        params: {
          state: selectedFilter.state,
          district: selectedFilter.district,
          tehsil: selectedFilter.tehshil,
          // visitStatus: "",
          // visitDate: "",
          // mmuHead: "",
        },
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "hgs",
        },
      });
      setVisitKPIdata(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsVisitKPIloading(false);
    }
  }, [
    selectedFilter.state,
    selectedFilter.district,
    selectedFilter.tehshil,
    token,
  ]);

  useEffect(() => {
    getVisitKPI();
  }, [
    getVisitKPI,
    selectedFilter.state,
    selectedFilter.district,
    selectedFilter.tehshil,
  ]);

  return {
    isVisitKPIloading,
    visitKPIdata,
  };
};

export default useGetVisitKPI;
