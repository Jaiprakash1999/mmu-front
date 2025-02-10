import axios from "axios";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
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
