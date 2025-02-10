import React, { memo, useState } from "react";
import PrimaryButton from "../../../../common-components/Buttons/PrimaryButton";
import { VISIT_TAGS } from "../../../../constants/Constant";
import useCheckIn from "./hooks/useCheckIn";
import useGetPatientList from "./hooks/useGetPatientList";
import useGetAllCompliants from "../../../doctor/create-prescription/hooks/useGetAllCompliants";
import { formatArray } from "../../../../utils/formateArray";
import SearchAndSelect from "../../../../common-components/SearchAndSelect";
import { useDispatch, useSelector } from "react-redux";
import { setDashboardDrawer } from "../../../../../redux-store/slice/checkInDrawerSlice";
// import SearchSelectFromAPI from "../../../../common-components/SearchSelectFromAPI";
import MultiSelectWithSearch from "../../../../common-components/MultiSelectWithSearch";
import {
  faAngleDown,
  faAngleUp,
  faCircleUser,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons/faXmark";
import closeCross from "../../../../../images/close_cross.svg";
import { useTranslation } from "react-i18next";
import MultiSelectWithAPIsearch from "../../../../common-components/MultiSelectWithAPIsearch";

const { REACT_APP_MMU_UNIT } = process.env || {};

const CreateAppointment = ({ patient = {} }) => {
  const { t } = useTranslation();
  const dashboardDrawer = useSelector((state) => state.dashboardDrawer);
  const dispatch = useDispatch();
  const [appointmentData, setAppointmentData] = useState({
    photo: patient.photo,
    patientId: patient.id,
    tags: [],
    chiefComplaint: [],
    bloodGroup: patient.bloodGroup,
    mmuUnit: REACT_APP_MMU_UNIT,
    visitType: "INPERSON",
  });

  const [isOnClear, setIsOnClear] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "patientId") {
      setAppointmentData((prev) => ({
        ...prev,
        patientId: value.id,
        photo: value.photo || value.thumbnail,
      }));
    } else {
      setAppointmentData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const { chiefComplaints, isChiefComplaintsLoading, getAllChiefComplaints } =
    useGetAllCompliants();

  const { isCheckInLoading, onCheckIn } = useCheckIn({
    appointmentData,
    setAppointmentData,
    setIsOnClear,
  });
  const { patientList, getPatientList, isPatientListLoading } =
    useGetPatientList();

  const onCloseDrawer = () => {
    dispatch(
      setDashboardDrawer({
        userDrawer: false,
        skipABHA: false,
        checkInDrawer: !dashboardDrawer.checkInDrawer,
      })
    );
  };

  console.log(appointmentData, "appointme");

  return (
    <div className="mx-3 my-2">
      <div className="flex justify-between">
        <h1 className="text-[#6B7280] text-base uppercase font-medium">
          {t("New Appointment")}
        </h1>
        <button onClick={() => onCloseDrawer()} className="text-[#6B7280]">
          <img src={closeCross} alt="closeCross" />
        </button>
      </div>
      <div className="w-20 h-20 mx-auto mt-5 rounded-full flex items-center justify-center overflow-hidden">
        {appointmentData.photo === "" ||
        appointmentData.photo === undefined ||
        appointmentData.photo === null ? (
          <FontAwesomeIcon icon={faCircleUser} size="5x" color="#999999" />
        ) : (
          <img
            src={`data:image/jpeg;base64,${appointmentData.photo}`}
            alt="Profile Preview"
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div>
        <form className="pb-4">
          <div className="flex flex-col my-2">
            <label className="text-sm mb-1 text-[#111928]">
              {t("Patient")}*
            </label>
            <SearchAndSelect
              prefixIcon={faUser}
              name="patientId"
              onChange={handleChange}
              patientList={patientList}
              getPatientList={getPatientList}
              isOnClear={isOnClear}
              setIsOnClear={setIsOnClear}
              isPatientListLoading={isPatientListLoading}
              defaultOptions={patient}
              placeholder={t("Select Patient")}
              className="focus:outline-none text-[#2D2E33] font-normal bg-[#F9FAFB] placeholder:font-normal rounded-lg ps-10 pe-2 border placeholder:text-[#9CA3AF] border-[#D1D5DB] text-sm py-2.5 w-full focus:border-[#2D2E33]"
            />
          </div>

          <div className="flex text-sm text-[#2D2E33] mb-2 flex-col">
            <label className="mb-1">{t("MMU Unit")}*</label>
            <input
              type="text"
              id="mmuUnit"
              className="border bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              name="mmuUnit"
              value={appointmentData.mmuUnit}
              onChange={handleChange}
              placeholder="MMU ..."
              maxLength={10} // Set maximum length to 10 characters
            />
          </div>

          <div className="flex flex-col mb-2">
            <label className="text-sm mb-1 text-[#111928]">
              {t("Chief Complaints")}*
            </label>
            {/* 
            <SearchSelectFromAPI
              getData={getAllChiefComplaints}
              options={formatArray(chiefComplaints)}
              isLoading={isChiefComplaintsLoading}
              name="chiefComplaint"
              onChange={handleChange}
              defaultOptions={{}}
              isOnClear={isOnClear}
              setIsOnClear={setIsOnClear}
              placeholder={t("Type")}
              className="focus:outline-none text-[#2D2E33] font-normal bg-[#F9FAFB] placeholder:font-normal rounded-lg ps-4 pe-2 border placeholder:text-[#9CA3AF] border-[#D1D5DB] text-sm py-2 w-full focus:border-[#2D2E33]"
            /> */}

            <MultiSelectWithAPIsearch
              getData={getAllChiefComplaints}
              options={formatArray(chiefComplaints)}
              isLoading={isChiefComplaintsLoading}
              name="chiefComplaint"
              onChange={handleChange}
              multiple
              textColor="#5E6066"
              defaultOptions={formatArray(appointmentData.chiefComplaint)}
              className="focus:outline-none text-[#2D2E33] font-normal bg-[#F9FAFB] placeholder:font-normal rounded-lg ps-4 pe-2 border placeholder:text-[#9CA3AF] border-[#D1D5DB] text-sm py-2 w-full focus:border-[#2D2E33]"
            />
          </div>
          <div className="flex mb-10 flex-col">
            <label className="text-sm mb-0.5 text-[#111928]">{t("Tags")}</label>
            <MultiSelectWithSearch
              options={formatArray(VISIT_TAGS)}
              multiple={true}
              showIcon={true}
              readOnly={false}
              required={false}
              onChange={handleChange}
              placeholder={t("Select")}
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
          <PrimaryButton
            disabled={
              appointmentData?.patientId === "" ||
              appointmentData?.chiefComplaint.length === 0 ||
              isCheckInLoading
            }
            buttonName={t("Check-In")}
            width="w-full"
            type="button"
            onClick={(e) => onCheckIn(e)}
          />
        </form>
      </div>
    </div>
  );
};

export default memo(CreateAppointment);
