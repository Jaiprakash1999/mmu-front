import axios from "axios";
import { useCallback, useState } from "react";
// import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetPatientList = () => {
  const [patientList, setPatientList] = useState([]);
  const [isPatientListLoading, setIsPatientListLoading] = useState(false);

  const getPatientList = useCallback(async (inputValue) => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/patient/search`,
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
      setPatientList(res.data);
    } catch (error) {
      console.error(error, "error");
    }
    setIsPatientListLoading(false);
  }, []);

  return {
    patientList,
    getPatientList,
    isPatientListLoading,
  };
};

export default useGetPatientList;
