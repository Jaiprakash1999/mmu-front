import axios from "axios";
import { useCallback, useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useGetHabitat = ({ selectedFilter = {} }) => {
  const [habitatList, setHabitatList] = useState([]);
  const [isHabitatLoading, setIsHabitationLoading] = useState(false);

  const getHabitatList = useCallback(
    async (searchInput = "") => {
      const token = localStorage.getItem("authToken");
      setIsHabitationLoading(true);
      try {
        const res = await axios.get(
          `${REACT_APP_API_KEY}/api/v1/mmu/mandal/habitations`,
          {
            params: {
              search: searchInput,
              mandal: selectedFilter?.mandalName,
              gramPanchayat: selectedFilter?.gramPanchayatName,
            },
            headers: {
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "hgs",
            },
          }
        );
        setHabitatList(res.data);
      } catch (error) {
      } finally {
        setIsHabitationLoading(false);
      }
    },
    [selectedFilter.gramPanchayatName, selectedFilter.mandalName]
  );

  return { habitatList, isHabitatLoading, getHabitatList };
};

export default useGetHabitat;
