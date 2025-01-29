import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import useGetAllVisit from "../../visit-list/hooks/useGetAllVisit";
import "react-toastify/dist/ReactToastify.css";
import { useSelector } from "react-redux";
const { REACT_APP_API_KEY } = process.env;

const useCheckIn = ({
  appointmentData = {},
  setAppointmentData = () => {},
  setIsOnClear = () => {},
}) => {
  const [isCheckInLoading, setIsCheckInLoading] = useState(false);
  const globalSearch = useSelector((state) => state.globalSearch);

  const { lat, lon, address } = globalSearch || {};
  const { state, suburb, town, state_district, county, postcode } =
    address || {};

  console.log(globalSearch, "global;");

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
          patientId: appointmentData?.patientId,
          doctorId: null,
          chiefComplaint: appointmentData?.chiefComplaint,
          visitType: "INPERSON",
          mandal: "Example",
          visitDate: new Date(),
          tags: appointmentData?.tags,
          mmuUnit: appointmentData?.mmuUnit,
          latitude: +lat,
          longitude: +lon,

          district: state_district,
          pincode: postcode,
          tehsil: county,
          state: state,
          city: suburb || town,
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
        patientId: "",
        tags: [],
        chiefComplaint: [],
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
