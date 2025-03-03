import axios from "axios";
import { useCallback, useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useGetGramPanchayat = ({ selectedFilter = {} }) => {
  const [gramPanchayatList, setMondalList] = useState([]);
  const [isGramPanchayatLoading, setIsMondalListLoading] = useState(false);

  const getGramPanchayat = useCallback(
    async (searchInput = "") => {
      const token = localStorage.getItem("authToken");
      setIsMondalListLoading(true);
      try {
        const res = await axios.get(
          `${REACT_APP_API_KEY}/api/v1/mmu/mandal/gram-panchayats`,
          {
            params: { search: searchInput, mandal: selectedFilter?.mandalName },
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
    },
    [selectedFilter?.mandalName]
  );

  return { gramPanchayatList, isGramPanchayatLoading, getGramPanchayat };
};

export default useGetGramPanchayat;
