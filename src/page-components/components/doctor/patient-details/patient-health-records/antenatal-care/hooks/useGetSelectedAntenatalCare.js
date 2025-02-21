import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetSelectedAntenatalCare = () => {
  const [isSelectedAntenatal, setIsSelectedAntenatal] = useState(false);

  const getSelectedAntenatal = async (antenatalFormId) => {
    setIsSelectedAntenatal(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/antenatal-care/${antenatalFormId}`,
        {
          params: {},
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      return res.data;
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
    setIsSelectedAntenatal(false);
  };

  return {
    isSelectedAntenatal,
    getSelectedAntenatal,
  };
};

export default useGetSelectedAntenatalCare;
