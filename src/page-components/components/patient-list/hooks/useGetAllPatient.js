import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetAllPatient = ({ inputValue = "" }) => {
  const [patientList, setPatientList] = useState([]);
  const [isPatientListLoading, setIsPatientListLoading] = useState(false);

  const getPatientList = useCallback(async () => {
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
      if (error.response === undefined) {
        toast.error("Oops somthing went wrong");
      } else {
        toast.error(
          Array.isArray(error?.response?.data?.message)
            ? error?.response?.data?.message.map((item) => item)
            : error?.response?.data?.message
        );
      }
    }
    setIsPatientListLoading(false);
  }, [inputValue]);

  const onShowMore = async (id) => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/patient/details/${id}`,
        {
          params: {},
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      const data = res.data;

      setPatientList((prev) => {
        return prev.map((item) => {
          return item.id === id ? { ...item, ...data } : item;
        });
      });
    } catch (error) {
      console.error(error, "error");
      if (error.response === undefined) {
        toast.error("Oops somthing went wrong");
      } else {
        toast.error(
          Array.isArray(error?.response?.data?.message)
            ? error?.response?.data?.message.map((item) => item)
            : error?.response?.data?.message
        );
      }
    }
  };

  useEffect(() => {
    getPatientList();
  }, [getPatientList, inputValue]);

  return {
    patientList,
    getPatientList,
    isPatientListLoading,
    onShowMore,
  };
};

export default useGetAllPatient;
