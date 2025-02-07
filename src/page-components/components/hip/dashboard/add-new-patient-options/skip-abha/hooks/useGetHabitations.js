import axios from "axios";
import { useCallback, useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useGetHabitations = () => {
  const [habitation, setHabitation] = useState([]);
  const [isHbaitaionLoading, setIsHabitationLoading] = useState(false);

  const getHabiations = useCallback(async (inputValue = "") => {
    setIsHabitationLoading(true);
    const token = localStorage.getItem("authToken");
    try {
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/mandal/habitations`,
        {
          params: {
            query: inputValue,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setHabitation(res.data);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsHabitationLoading(false);
    }
  }, []);

  return {
    habitation,
    isHbaitaionLoading,
    getHabiations,
  };
};

export default useGetHabitations;
