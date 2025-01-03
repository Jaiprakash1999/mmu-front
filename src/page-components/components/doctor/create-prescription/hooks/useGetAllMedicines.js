import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;
const useGetAllMedicines = () => {
  const [allMedicines, setAllMedicines] = useState([]);
  const [isMedicineLoading, setIsMedicineLoading] = useState(true);

  const getAllMedicines = useCallback(async () => {
    try {
      const res = await axios.get(`${REACT_APP_API_KEY}/api/getAllMedicines`);
      setAllMedicines(res.data);
    } catch (error) {
      console.error(error, "error");
      toast.error("Oops somthing went wrong", {
        position: "top-center",
      });
    }
    setIsMedicineLoading(false);
  }, []);

  useEffect(() => {
    getAllMedicines();
  }, [getAllMedicines]);

  return {
    allMedicines,
    isMedicineLoading,
  };
};

export default useGetAllMedicines;
