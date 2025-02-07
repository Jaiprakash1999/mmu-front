import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { setDashboardDrawer } from "../../../../../../../redux-store/slice/checkInDrawerSlice";
const { REACT_APP_API_KEY } = process.env;

const useAddPatientWithoutAbha = ({
  patientInfo,
  setPatientInfo = () => {},
  setPatient = () => {},
  setExistingPatientModal = () => {},
}) => {
  const dispatch = useDispatch();
  const [isAddPatientLoading, setIsAddPatientLoading] = useState(false);
  const [existingPatientList, setExistingPatientList] = useState({});

  const onAddNew = async (e, value = false) => {
    e.preventDefault();
    setIsAddPatientLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/patient`,
        {
          name: patientInfo?.name,
          bloodGroup: patientInfo?.bloodGroup,
          photo: patientInfo?.photo,
          phoneNumber: patientInfo?.phoneNumber,
          dateOfBirth: +patientInfo?.dateOfBirth,
          monthOfBirth: +patientInfo?.monthOfBirth,
          yearOfBirth: +patientInfo?.yearOfBirth,
          gender: patientInfo?.gender,
          address: patientInfo?.address,
<<<<<<< HEAD
          habitat: patientInfo?.habitatId,
=======
          // mondal: patientInfo?.mondal,
>>>>>>> 6bc4224a530a11fcaed11c0c3bc6cc752de1da6c
          district: patientInfo?.district,
          state: patientInfo?.state,
          pincode: patientInfo?.pincode,
          tehsil: patientInfo?.tehsil,
          city: patientInfo?.city,
          patientTag: patientInfo?.patientTag,
          warning: value,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      if (res.status === 200) {
        setExistingPatientList(res.data);
        setExistingPatientModal(true);
      } else {
        setPatient(res.data?.savdPatient);
        toast.success("Patient added successfully !", {
          position: "top-center",
        });
        setTimeout(() => {
          setPatientInfo({
            name: "",
            phoneNumber: "",
            age: "",
            dob: "",
            pincode: "",
            gender: "",
          });
        }, 1000);
        setTimeout(() => {
          dispatch(
            setDashboardDrawer({
              skipABHA: false,
              checkInDrawer: true,
              userDrawer: false,
            })
          );
        }, 1000);
      }
    } catch (error) {
      console.error(error, "error");
      if (error.response === undefined) {
        toast.error("Oops somthing went wrong");
      } else {
        toast.error(error?.response?.data?.message);
      }
    }
    setIsAddPatientLoading(false);
  };
  return {
    onAddNew,
    isAddPatientLoading,
    existingPatientList,
  };
};

export default useAddPatientWithoutAbha;
