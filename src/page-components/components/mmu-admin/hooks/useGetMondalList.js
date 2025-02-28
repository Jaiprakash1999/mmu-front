import axios from "axios";
import { useCallback, useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useGetMondalList = () => {
  const [mondalList, setMondalList] = useState([]);
  const [isMondalListLoading, setIsMondalListLoading] = useState(false);

  const getMondalList = useCallback(async (searchInput = "") => {
    const token = localStorage.getItem("authToken");
    setIsMondalListLoading(true);
    try {
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/mandal/mandals`,
        {
          params: { search: searchInput },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setMondalList(res.data);
    } catch (error) {
    } finally {
      setIsMondalListLoading(false);
    }
  }, []);

  return { mondalList, isMondalListLoading, getMondalList };
};

export default useGetMondalList;
