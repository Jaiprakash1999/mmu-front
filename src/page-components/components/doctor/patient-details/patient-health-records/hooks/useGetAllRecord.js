import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useGetAllRecord = () => {
  const [patientRecord, setPatientRecord] = useState({});
  const [isRecordLoading, setIsRecordLoading] = useState(false);
  const patientData = useSelector((state) => state.patientDetails);

  console.log(patientData, "patientData in all record");

  const { patientId, id } = patientData || {};
  let correctID = patientId;
  if (patientId === undefined) {
    correctID = id;
  }
  const getAllPatientRecord = useCallback(async () => {
    setIsRecordLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/${correctID}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setPatientRecord(res.data?.records);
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
    setIsRecordLoading(false);
  }, [correctID]);

  useEffect(() => {
    if (correctID !== undefined) {
      getAllPatientRecord();
    }
  }, [correctID, getAllPatientRecord]);

  return {
    patientRecord,
    isRecordLoading,
    getAllPatientRecord,
  };
};

export default useGetAllRecord;
