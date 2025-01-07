import React, { useCallback, useRef, useState } from "react";
import { FaCamera, FaCloudUploadAlt } from "react-icons/fa";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import Select from "../../../../../common-components/Select";
import {
  BLOOD_GROUP_OPTIONS,
  GENDER,
  TAGS,
} from "../../../../../constants/Constant";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import { setDashboardDrawer } from "../../../../../../redux-store/slice/checkInDrawerSlice";
import {
  faAngleDown,
  faAngleUp,
  faCircleUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import useAddPatientWithoutAbha from "./hooks/useAddPatientWithoutAbha";
import closeCross from "../../../../../../images/close_cross.svg";
import { setUploadProfilePhoto } from "../../../../../../redux-store/slice/profilePhotoUplaodSlice";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import Webcam from "react-webcam";
import MultiSelectWithSearch from "../../../../../common-components/MultiSelectWithSearch";
import SearchSelectFromAPI from "../../../../../common-components/SearchSelectFromAPI";
import useGetAllCompliants from "../../../../doctor/create-prescription/hooks/useGetAllCompliants";
import { formatArray } from "../../../../../utils/formateArray";

const calculateDobFromAge = (age) => {
  const currentYear = new Date().getFullYear();
  const birthYear = currentYear - age;
  return new Date(birthYear, 0, 1); // Assume DOB is January 1st for simplicity
};

const calculateAgeFromDob = (dob) => {
  const birthDate = new Date(dob);
  const ageDifMs = Date.now() - birthDate.getTime();
  const ageDate = new Date(ageDifMs); // miliseconds from epoch
  return Math.abs(ageDate.getUTCFullYear() - 1970);
};

const AddNewPatientWithoutAbha = ({ setPatient = () => {} }) => {
  const dispatch = useDispatch();
  const [patientInfo, setPatientInfo] = useState({
    name: "",
    phoneNumber: "",
    age: "",
    dob: "",
    // addressLine: "",
    // district: "",
    // city: "",
    // pincode: "",
    email: "",
    gender: "",
    // referBy: "",
    // referByPhone: "",
    bloodGroup: "",
    addressList: [
      {
        primaryAddress: true,
        address: "",
        district: "",
        state: "",
        pincode: "",
        city: "",
        tehsil: "",
      },
    ],
    location: { latitude: null, longitude: null },
  });

  const fileInputRef = useRef(null);
  const profilePhotoUploaded = useSelector(
    (state) => state.profilePhotoUploaded
  );

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        dispatch(setUploadProfilePhoto(reader.result));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleChange = (e, index) => {
    const { name, value } = e.target || {};
    if (index !== undefined) {
      const addressLine = [...patientInfo.addressList];
      addressLine[index] = {
        ...addressLine[index],
        [name]: value,
      };
      setPatientInfo({
        ...patientInfo,
        addressList: addressLine,
      });
    } else {
      if (name === "phoneNumber" || name === "pincode") {
        const numericValue = value.replace(/\D/g, "");
        // Limit to maximum 10 characters
        const maxLengthValue = numericValue.slice(0, 10);
        setPatientInfo((prev) => ({ ...prev, [name]: maxLengthValue }));
      } else if (name === "age") {
        const age = calculateDobFromAge(value);
        setPatientInfo((prev) => ({
          ...prev,
          dob: moment(age).format("yyyy-MM-DD"),
          [name]: value,
        }));
      } else if (name === "dob") {
        const dob = calculateAgeFromDob(value);
        setPatientInfo((prev) => ({ ...prev, age: dob, [name]: value }));
      } else {
        setPatientInfo((prev) => ({ ...prev, [name]: value }));
      }
    }
  };

  const isFormValid = () => {
    const requiredFields = [
      "name",
      "phoneNumber",
      "age",
      "dob",
      // "addressLine",
      // "city",
      // "pincode",
      "gender",
      "bloodGroup",
    ];
    return requiredFields.every((field) => patientInfo[field] !== "");
  };
  const { onAddNew, isAddPatientLoading } = useAddPatientWithoutAbha({
    patientInfo,
    setPatientInfo,
    setPatient,
  });

  const { chiefComplaints, isChiefComplaintsLoading, getAllChiefComplaints } =
    useGetAllCompliants();

  const onClose = () => {
    dispatch(
      setDashboardDrawer({
        cuserDrawer: false,
        checkInDrawer: false,
        skipABHA: false,
      })
    );
  };

  const webcamRef = useRef(null);
  const [isOnClear, setIsOnClear] = useState(false);
  const [isWebcamOpen, setWebcamOpen] = useState(false);

  const toggleWebcam = () => {
    setWebcamOpen((prevState) => !prevState);
  };

  const capture = useCallback(() => {
    if (webcamRef.current) {
      const imageSr = webcamRef.current.getScreenshot();
      dispatch(setUploadProfilePhoto(imageSr));
      setWebcamOpen(false); // Close webcam after capturing the image
    }
  }, [webcamRef]);
  console.log(patientInfo, "patientInfo");

  const fetchLocation = () => {
    if ("geolocation" in navigator) {
      console.log("Geolocation supported.");
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;

          setPatientInfo((prev) => ({
            ...prev,
            location: { latitude: latitude, longitude: longitude },
          }));
          console.log("location fetched successfully"); // Clear any previous errors
          toast.success("location fetched successfully !", latitude, longitude);
        },
        (err) => {
          console.log(`Error fetching location: ${err.message}`);
        },
        {
          enableHighAccuracy: true, // Use high-accuracy mode (if available)
          timeout: 10000, // Timeout after 10 seconds
          maximumAge: 0, // Do not use cached position
        }
      );
    } else {
      console.log("Geolocation is not supported by your browser.");
    }
  };

  const fetchAddressFromCoordinates = async (latitude, longitude) => {
    try {
      const resp = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      );
      console.log(resp.data, "address from coerdinates");
      setPatientInfo((prev) => ({
        ...prev,
        addressList: [
          {
            address: resp.data.display_name,
            district: resp.data.address.state_district,
            state: resp.data.address.state,
            pincode: resp.data.address.postcode,
            tehsil: resp.data.address.county,
            city: resp.data.address.suburb || resp.data.address.town,
          },
        ],
      }));
    } catch (error) {
      console.log("Failed to fetch address:", error);
    }
  };

  return (
    <div className="mx-3 py-2">
      <ToastContainer />
      <div className="flex justify-between">
        <h1 className="text-[#6B7280] text-base uppercase font-medium">
          <button onClick={fetchLocation}>Add Patient </button>
        </h1>

        <button onClick={() => onClose()} className="text-[#6B7280]">
          <img src={closeCross} alt="closeCross" />
        </button>
      </div>

      {/* <h1 className="text-sm mt-3 text-[#9CA3AF]">
        <button
          onClick={() =>
            fetchAddressFromCoordinates(
              patientInfo.location.latitude,
              patientInfo.location.longitude
            )
          }
        >
          Register Patient
        </button>
      </h1> */}

      <div className="flex relative flex-col items-center justify-center">
        {/* Clickable area to upload and preview the image */}
        <div className=" w-20 h-20 rounded-full border border-gray-300 flex items-center justify-center overflow-hidden">
          {isWebcamOpen && (
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className=" object-cover rounded-full w-20 h-20"
            />
          )}
          {profilePhotoUploaded && !isWebcamOpen && (
            <img
              src={profilePhotoUploaded}
              alt="Profile Preview"
              className="w-full h-full object-cover"
            />
          )}
          {!isWebcamOpen && !profilePhotoUploaded && (
            <FontAwesomeIcon icon={faCircleUser} size="5x" color="#2323" />
          )}
        </div>

        {/* Hidden file input */}
      </div>

      <div className="flex w-full mt-3 mb-1 justify-between items-center">
        <button
          onClick={isWebcamOpen ? capture : toggleWebcam}
          className="flex active:animate-bounce gap-2 hover:border-2 w-[45%] h-8 border disabled:bg-[#F9FAFB] items-center justify-center bg-white border-[#C6C7C9] item-center py-2 rounded-lg text-sm text-[#1F2A37]"
        >
          <FaCamera /> {isWebcamOpen ? "Click Photo" : "Open Camera"}
        </button>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageUpload}
          className="hidden"
        />
        <button
          onClick={handleImageClick}
          className="flex  active:animate-bounce gap-2 w-[45%] hover:border-2 h-8 border disabled:bg-[#F9FAFB] items-center justify-center bg-white border-[#C6C7C9] item-center py-2 rounded-lg text-sm text-[#1F2A37]"
        >
          <FaCloudUploadAlt />
          Upload Photo
        </button>
      </div>

      <div className="flex mt-1 text-sm text-[#2D2E33] flex-col">
        <label className="mb-1">Patient Name*</label>
        <input
          type="text"
          name="name"
          placeholder="name"
          value={patientInfo.name}
          onChange={handleChange}
          className="border  bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
        />
      </div>
      <div className="flex items-center gap-3">
        <div className="text-sm text-[#2D2E33] w-1/2 py-2 flex flex-col">
          <div className="mb-1">Gender*</div>
          <Select
            options={GENDER}
            name="gender"
            placeholder="gender"
            value={patientInfo.gender}
            onChange={handleChange}
            required={false}
            readOnly
            upIcon={faAngleUp}
            openTopPosition="top-2"
            closeTopPosition="top-2"
            downIcon={faAngleDown}
            className="border w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
          />
        </div>
        <div className="text-sm text-[#2D2E33] flex flex-col">
          <label className="mb-1">Date of birth*</label>
          <input
            type="date"
            name="dob"
            dateFormat="yyyy-MM-dd"
            value={patientInfo.dob}
            onChange={handleChange}
            style={{ padding: "7px" }}
            className="border-[#D1D5DB] bg-[#F9FAFB] uppercase w-32  focus:border-[#2D2E33] text-sm text-gray-800 border placeholder:text-[#6B7280] focus:outline-none rounded-lg px-3"
          />
        </div>

        <div className="text-sm flex flex-col text-[#2D2E33]  py-2">
          <label className="mb-1">Age*</label>
          <input
            type="text"
            onChange={handleChange}
            placeholder="Age"
            name="age"
            value={patientInfo.age}
            className="border w-12 bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] ps-3.5"
          />
        </div>
      </div>

      <div className="text-sm text-[#2D2E33] flex-col">
        <label className="mb-1">Blood Group*</label>
        <Select
          options={BLOOD_GROUP_OPTIONS}
          readOnly
          name="bloodGroup"
          value={patientInfo.bloodGroup}
          onChange={handleChange}
          className="focus:outline-none text-[#2D2E33] bg-[#F9FAFB] font-normal rounded-lg ps-4 border placeholder:text-[#9CA3AF] placeholder:font-normal  border-[#D1D5DB] text-sm py-2 w-full focus:border-[#2D2E33]"
        />
      </div>
      <div className="flex flex-col my-2">
        <label className="text-sm mb-0.5 text-[#111928]">
          Chief Complaints*
        </label>

        <SearchSelectFromAPI
          getData={getAllChiefComplaints}
          options={formatArray(chiefComplaints)}
          isLoading={isChiefComplaintsLoading}
          name="chiefComplaint"
          onChange={handleChange}
          defaultOptions={{}}
          isOnClear={isOnClear}
          setIsOnClear={setIsOnClear}
          placeholder="Type"
          className="focus:outline-none text-[#2D2E33] font-normal bg-[#F9FAFB] placeholder:font-normal rounded-lg ps-4 pe-2 border placeholder:text-[#9CA3AF] border-[#D1D5DB] text-sm py-2 w-full focus:border-[#2D2E33]"
        />
      </div>
      <div className="flex flex-col">
        <label className="text-sm mb-0.5 text-[#111928]">Tags</label>

        <MultiSelectWithSearch
          options={TAGS}
          multiple={true}
          showIcon={true}
          readOnly={false}
          required={false}
          onChange={handleChange}
          placeholder="Select"
          name="tags"
          labelKey="label"
          valueKey="value"
          isOnClear={isOnClear}
          setIsOnClear={setIsOnClear}
          showPrefixIcon={false}
          upIcon={faAngleUp}
          downIcon={faAngleDown}
          deleteIcon={faXmark}
          defaultOptions={[]}
          openTopPosition="top-2"
          closeTopPosition="top-2"
          className="focus:outline-none text-[#2D2E33] bg-[#F9FAFB] font-normal rounded-lg ps-4 border placeholder:text-[#9CA3AF] placeholder:font-normal  border-[#D1D5DB] text-sm py-2 w-full focus:border-[#2D2E33]"
        />
      </div>

      <div className="flex text-sm text-[#2D2E33] flex-col">
        <label className="mb-1">Mobile Number*</label>
        <input
          type="text" // Use type="text" for desktop users
          id="phoneNumber"
          className="border bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
          name="phoneNumber"
          value={patientInfo.phoneNumber}
          onChange={handleChange}
          placeholder="Enter your mobile number"
          maxLength={10} // Set maximum length to 10 characters
        />
      </div>

      <div className="text-sm text-[#2D2E33] flex my-2 flex-col">
        <label className="mb-1">Address*</label>
        <textarea
          type="text"
          name="address"
          value={patientInfo.addressList[0].address}
          placeholder="Address"
          rows={3}
          onChange={(e) => handleChange(e, 0)}
          className="border bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
        />
      </div>

      <div className="flex bg-white py-2  gap-3 justify-center">
        <PrimaryButton
          onClick={(e) => onAddNew(e)}
          disabled={!isFormValid() || isAddPatientLoading}
          type="submit"
          buttonName="Add Patient"
          className="bg-[#4C6AF7] hover:border-[#D8E3FF] disabled:bg-[#F9FAFB] disabled:border-[#C6C7C9] disabled:text-[#A2A3A7] flex justify-center border border-[#1A56DB] item-center px-6 py-2 rounded-lg text-sm text-[#FFFFFF]"
        />
      </div>
    </div>
  );
};

export default AddNewPatientWithoutAbha;
