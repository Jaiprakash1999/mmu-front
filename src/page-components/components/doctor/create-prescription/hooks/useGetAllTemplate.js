import axios from "axios";
import { useCallback, useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useGetAllTemplate = () => {
  const [allTemplate, setAllTemplate] = useState([]);
  const [isTemplateLoading, setIsTemplateLoading] = useState(true);

  const getAllTemplate = useCallback(async (inputValue = "") => {
    const token = localStorage.getItem("authToken");
    try {
      const res = await axios.get(`${REACT_APP_API_KEY}/api/v1/mmu/template`, {
        params: { query: inputValue },
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "hgs",
        },
      });
      setAllTemplate(res.data);
      setIsTemplateLoading(false);
    } catch (error) {
      console.error(error, "error");
      setIsTemplateLoading(false);
    }
  }, []);

  return {
    allTemplate,
    isTemplateLoading,
    getAllTemplate,
  };
};

export default useGetAllTemplate;
