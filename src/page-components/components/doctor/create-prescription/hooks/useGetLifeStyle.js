import axios from "axios";
import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
const { REACT_APP_API_KEY } = process.env;

const useGetLifeStyle = () => {
  const [lifestyleData, setLifeStyleData] = useState([]);
  const [isLifeStyleLoading, setIsLifeStyleLoading] = useState(false);
  const prescriptionData = useSelector((state) => state.prescriptionData);

  const { diagnosis = [] } = prescriptionData || {};

  const getLifeStyleData = useCallback(
    async (inputValue = "") => {
      setIsLifeStyleLoading(true);
      try {
        const token = localStorage.getItem("authToken");
        const res = await axios.get(
          `${REACT_APP_API_KEY}/api/v1/mmu/cortex/lifestyle/search`,
          {
            params: {
              diagnosis: diagnosis[0],
              query: inputValue,
            },
            headers: {
              Authorization: `Bearer ${token}`,
              "ngrok-skip-browser-warning": "hgs",
            },
          }
        );
        setLifeStyleData(res.data?.lifestyles);
      } catch (error) {
        console.log(error, "error");
      }
      setIsLifeStyleLoading(false);
    },
    [diagnosis]
  );

  return {
    getLifeStyleData,
    isLifeStyleLoading,
    lifestyleData,
  };
};

export default useGetLifeStyle;
