import axios from "axios";
import { useCallback, useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetAllCompliants = () => {
  const [chiefComplaints, setChiefComplaints] = useState([]);
  const [isChiefComplaintsLoading, setIsChiefComplaintsLoading] =
    useState(true);

  const getAllChiefComplaints = useCallback(async (inputValue = "") => {
    const token = localStorage.getItem("authToken");
    try {
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/cortex/symptoms/search`,
        {
          params: { query: inputValue },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setChiefComplaints(res.data?.chiefComplaints);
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
