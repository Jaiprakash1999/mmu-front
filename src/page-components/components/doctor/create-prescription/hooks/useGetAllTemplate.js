import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

const useGetAllTemplate = () => {
  const [allTemplate, setAllTemplate] = useState([]);
  const [isTemplateLoading, setIsTemplateLoading] = useState(true);

  const getAllTemplate = useCallback(async (inputValue = "") => {
    const token = localStorage.getItem("authToken");
    try {
      const res = await axios.get(`/v2/scroll/template/search`, {
        params: { query: inputValue },
        headers: {
          Authorization: token,
        },
      });
      setAllTemplate(res.data);
      setIsTemplateLoading(false);
    } catch (error) {
      console.error(error, "error");
      toast.error("Oops somthing went wrong", {
        position: "top-center",
      });
      setIsTemplateLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllTemplate();
  }, [getAllTemplate]);

  return {
    allTemplate,
    isTemplateLoading,
    getAllTemplate,
  };
};

export default useGetAllTemplate;
