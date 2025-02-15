import axios from "axios";
import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env;

const useAddScreeingForm = ({
  screeningFormInfo = {},
  getScreeningData = () => {},
  setActiveHealthTab = () => {},
}) => {
  const [isAddingScreeing, setIsAddingScreening] = useState(false);
  const patientData = useSelector((state) => state.patientDetails);
  const { patientId } = patientData || {};

  const { labTest, diagnosis } = screeningFormInfo || {};

  console.log(labTest, "labTest");

  const onSubmitScreeningForm = async () => {
    setIsAddingScreening(true);
    try {
      const token = localStorage.getItem("authToken");
      await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/records/screening-form/initiate`,
        {
          patientId: patientId,
          diagnosis: diagnosis,
          labInvestigations: labTest,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );

      toast.success("Screening Form is submitted successfully !");
      getScreeningData();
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
      setIsAddingScreening(false);
    }
  };

  return { isAddingScreeing, onSubmitScreeningForm };
};

export default useAddScreeingForm;
