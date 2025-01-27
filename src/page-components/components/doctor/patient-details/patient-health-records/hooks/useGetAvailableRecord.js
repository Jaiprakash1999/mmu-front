import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const { REACT_APP_API_KEY } = process.env;

// const getFormatedData = async (availableRecords = []) => {
//   const finalResult = [];
//   availableRecords.forEach((item) => {
//     const { careContexts } = item || {};
//     let formatedCareContexts = {};
//     for (let care of careContexts) {
//       if (formatedCareContexts[care.type] !== undefined) {
//         formatedCareContexts[care.type].push(care);
//       } else {
//         formatedCareContexts[care.type] = [care];
//       }
//     }
//     const updatedItem = {
//       ...item,
//       careContexts: formatedCareContexts,
//       noOfDocument: careContexts.length,
//     };
//     finalResult.push(updatedItem);
//   });
//   return finalResult;
// };

const useGetAvailableRecord = () => {
  const patientData = useSelector((state) => state.patientDetails);
  const { id } = patientData || {};

  const [prescriptionData, setPrescriptionData] = useState([]);
  const [vitalData, setVitalData] = useState([]);

  const [isRecordLoading, setIsRecordLoading] = useState(false);

  const getAvailableRecord = useCallback(async () => {
    const vitalAPI = `${REACT_APP_API_KEY}/api/v1/mmu/records/vital`;
    const prescriptionAPI = `${REACT_APP_API_KEY}/api/v1/mmu/records/prescription`;

    setIsRecordLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const [vitalResponse, prescriptionResponse] = await Promise.allSettled([
        axios.get(vitalAPI, {
          params: {
            visitId: id,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }),
        axios.get(prescriptionAPI, {
          params: {
            visitId: id,
          },
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }),
      ]);
      setPrescriptionData(prescriptionResponse.data);
      setVitalData(vitalResponse.data);

      console.log(vitalResponse, ",jsahdkaufuskjfydcg");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
    setIsRecordLoading(false);
  }, [id]);

  useEffect(() => {
    if (id !== undefined) {
      getAvailableRecord();
    }
  }, [id, getAvailableRecord]);

  return {
    prescriptionData,
    vitalData,
    isRecordLoading,
    getAvailableRecord,
  };
};

export default useGetAvailableRecord;
