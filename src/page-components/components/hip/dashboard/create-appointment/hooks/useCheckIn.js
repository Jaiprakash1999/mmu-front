import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import useGetAllVisit from "../../visit-list/hooks/useGetAllVisit";
import "react-toastify/dist/ReactToastify.css";
const { REACT_APP_API_KEY } = process.env;

const useCheckIn = ({
  appointmentData = {},
  setAppointmentData = () => {},
  setIsOnClear = () => {},
}) => {
  const [isCheckInLoading, setIsCheckInLoading] = useState(false);

  const { getAllPatientVisit } = useGetAllVisit();
  const onCheckIn = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsCheckInLoading(true);

    try {
      const token = localStorage.getItem("authToken");
      await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/visit`,
        {
          mrNo: appointmentData.mrNo,
          tags: appointmentData.tags,
          chiefComplaint: appointmentData.chiefComplaint,
          visitType: appointmentData.visitType,
          bloodGroup: appointmentData.bloodGroup,
          mmuUnit: appointmentData.mmuUnit,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      getAllPatientVisit();
      setAppointmentData({
        mrNo: "",
        tags: [],
        chiefComplaint: "",
        visitType: "INPERSON",
        mmuUnit: "AIRAWAT",
        bloodGroup: "",
      });
      setIsOnClear(true);
      toast.success("Patient checked in successfully", {
        position: "top-center",
      });
    } catch (error) {
      console.error(error, "error");
    }
    setIsCheckInLoading(false);
  };

  return {
    isCheckInLoading,
    onCheckIn,
  };
};

export default useCheckIn;
