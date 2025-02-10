import axios from "axios";
import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useAddWellnessRecord = ({
  wellnessRecordInfo = {},
  getWellnessRecord = () => {},
  setActiveHealthTab = () => {},
}) => {
  const [isAddingWellness, setIsAddingWellness] = useState(false);
  const patientData = useSelector((state) => state.patientDetails);
  const { id } = patientData || {};

  const {
    height,
    weight,
    temperature,
    pulseRate,
    bloodPressure,
    lungs,
    respiratoryRate,
    spo2,
    heartRate,
  } = wellnessRecordInfo || {};

  const onSubmittingWellness = async () => {
    setIsAddingWellness(true);
    try {
      const token = localStorage.getItem("authToken");
      await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/vital`,
        {
          visitId: id,
          weightInKg: +weight,
          heightInCm: +height,
          heartRateInBpm: +heartRate,
          lungs: lungs,
          tempratureInCelcuis: +temperature,
          bloodPressure: bloodPressure,
          spo2InPercent: +spo2,
          respiratoryRateInBpm: +respiratoryRate,
          pulseRateInBpm: +pulseRate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );

      toast.success("Vital record is submitted successfully !");
      getWellnessRecord();
      setTimeout(() => {
        setActiveHealthTab("");
      }, 1000);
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
    } finally {
      setIsAddingWellness(false);
    }
  };

  return { isAddingWellness, onSubmittingWellness };
};

export default useAddWellnessRecord;
