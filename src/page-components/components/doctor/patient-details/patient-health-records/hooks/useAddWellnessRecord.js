import axios from "axios";
import moment from "moment";
import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useAddWellnessRecord = ({
  wellnessRecordInfo = {},
  getWellnessRecord = () => {},
}) => {
  const [isAddingWellness, setIsAddingWellness] = useState(false);
  const patientData = useSelector((state) => state.patientDetails);
  const { id, patientId } = patientData || {};

  const {
    height = "",
    weight = "",
    temperature = "",
    pulseRate = "",
    bloodPressure = "",
    lungs = "",
    respiratoryRate = "",
    spo2 = "",
  } = wellnessRecordInfo || {};

  const onSubmittingWellness = async () => {
    setIsAddingWellness(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/vital`,
        {
          visitId: id,
          patient: patientId,
          height: height,
          weight: weight,
          lungs: lungs,
          temperature: temperature,
          spo2: spo2,
          bloodPressure: bloodPressure,
          respiratoryRate: respiratoryRate,
          pulseRate: pulseRate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      console.log(res.data);
      toast.success("Wellness record is submitted successfully !");
      setTimeout(() => {
        getWellnessRecord();
      }, 1000);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    }
    setIsAddingWellness(false);
  };

  return { isAddingWellness, onSubmittingWellness };
};

export default useAddWellnessRecord;
