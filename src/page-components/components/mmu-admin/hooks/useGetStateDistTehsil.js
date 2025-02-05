import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { MONDAL_NAME } from "../../../constants/Constant";
const { REACT_APP_API_KEY } = process.env || {};

const useGetStateDistTehsil = () => {
  const [district, setDistrict] = useState([]);
  const [state, setState] = useState([]);
  const [tehsil, setTehsil] = useState([]);
  const [mondal, setMondal] = useState(MONDAL_NAME);

  const token = localStorage.getItem("authToken");

  const getVisitDistTehsilState = useCallback(async () => {
    const stateAPI = `${REACT_APP_API_KEY}/api/v1/mmu/visit/states`;
    const districtAPI = `${REACT_APP_API_KEY}/api/v1/mmu/visit/districts`;
    const tehsilAPI = `${REACT_APP_API_KEY}/api/v1/mmu/visit/tehsils`;

    try {
      const [response1, response2, response3] = await Promise.all([
        axios.get(stateAPI, {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }),
        axios.get(districtAPI, {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }),
        axios.get(tehsilAPI, {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }),
      ]);
      setState(response1.data);
      setDistrict(response2.data);
      setTehsil(response3.data);
      setMondal(MONDAL_NAME);
    } catch (error) {
      console.log(error, "error");
    }
  }, [token]);

  useEffect(() => {
    getVisitDistTehsilState();
  }, [getVisitDistTehsilState]);

  return {
    state,
    mondal,
    district,
    tehsil,
  };
};

export default useGetStateDistTehsil;
