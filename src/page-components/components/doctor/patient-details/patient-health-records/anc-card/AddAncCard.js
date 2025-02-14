import React, { useState } from "react";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import Modal from "../../../../../common-components/Modal";
import useAddWellnessRecord from "../hooks/useAddWellnessRecord";
import Select from "../../../../../common-components/Select";
import {
  GENDER,
  LUNGS_OPTION,
  OBSTETRIC_COMPLICATION,
  OBSTETRIC_COMPLICATION_PAST_HISTORY,
} from "../../../../../constants/Constant";
import { formatArray } from "../../../../../utils/formateArray";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import DynamicTable from "../../../../../common-components/DynamicTable";
import DynamicTable1 from "../../../../../common-components/DynamicTable1";
import ExaminationTable from "../../../../../common-components/ExaminationTable";
import AntenatalVisitsTable from "../../../../../common-components/AntenatalVisitsTable";
import AbdominalExaminationTable from "../../../../../common-components/AbdominalExaminationTable";
import EssentialInvestigationsTable from "../../../../../common-components/EssentialInvestigationsTable";
import PreviousChildrenTable from "../../../../../common-components/PreviousChildrenTable";
import VisitDetailsTable from "../../../../../common-components/VisitDetailsTable";
import useInitiateAnsCard from "../hooks/useInitiateAnsCard";
import { useSelector } from "react-redux";

const AddAncCard = ({ setActiveHealthTab = () => {}, activeHealthTab }) => {
  const { ansCardInitiate, isInitiatingAns } = useInitiateAnsCard();
  const patientData = useSelector((state) => state.patientDetails);
  console.log(patientData)
  const initialState = {
    patientId: patientData?.patientId,
    dateOfRegistration: "",
    uptPositiveDate: "",
    // doneBy: "",
    idNo: "",
    // pregnantName: "",
    // age: "",
    husbandName: "",
    hamletMandal: "",
    contactNo: "",
    chwSupervisorName: "",
    pregnantGPLAD: "",
    prevDelNormal: "",
    prevDelLSCS: "",
    prevChildren: [{ name: "" }],
    lmp: "",
    edd: "",
    scanEdd: "",
    visitDetails: [
      {
        visitDate: "",
        ancCheckup: "",
        monthsOfPregnancy: "",
        complaints: "",
        weight: "",
        pallor: "",
        urinaryParams: "",
        temprature: "",
        pr: "",
        bp: "",
        sfhAgInCm: "",
        fhr: "",
        hb: "",
        scanEddReport: "",
        diagnosis: "",
        ironTablet: "",
        calciumTablet: "",
        neurocanForteTablet: "",
        ironSucroseDetails: "",
        referral: "",
      },
    ],
    deliveryBabyDetails: {
      dileveryDate: "",
      dileveryTime: "",
      place: "",
      gender: "",
      age: null,
      weight: null,
      cry: null,
      familyPlanning: "",
      remarks: "",
    },
  };

  const [ancDetails, setAncDetails] = useState(initialState);

  const handleGeneralDetailsChange = (field, value) => {
    setAncDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleDeliveryDetailsChange = (field, value) => {
    setAncDetails((prev) => ({
      ...prev,
      deliveryBabyDetails: {
        ...prev.deliveryBabyDetails,
        [field]: value,
      },
    }));
  };

  const handlePreviousChildrenChange = (index, field, value) => {
    setAncDetails((prev) => {
      if (field === "new") {
        return {
          ...prev,
          prevChildren: [...prev.prevChildren, value],
        };
      }
  
      const updatedChildren = [...prev.prevChildren];
      updatedChildren[index] = {
        ...updatedChildren[index],
        [field]: value,
      };
  
      return {
        ...prev,
        prevChildren: updatedChildren,
      };
    });
  };
  
  const handleVisitsChange = (index, field, value) => {
    setAncDetails((prev) => {
      if (field === "new") {
        return {
          ...prev,
          visitDetails: [...prev.visitDetails, value],
        };
      }
  
      const updatedVisits = [...prev.visitDetails];
      updatedVisits[index] = {
        ...updatedVisits[index],
        [field]: value,
      };
  
      return {
        ...prev,
        visitDetails: updatedVisits,
      };
    });
  };

  const onReset = () => {
    setAncDetails(initialState);
  };

  const handleSubmitClick = () => {
      ansCardInitiate(ancDetails);
      // setActiveHealthTab("");
      // setAncDetails(initialState)
      console.log(ancDetails)
    };

  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "anc_card" ? true : false}
        onClose={() => setActiveHealthTab("")}
        modalHeight="h-4/5"
        modalWidth="w-[80%]"
      >
        <div className="py-4 px-6">
          <h1 className="text-[#2D2E33 text-base fle  text-center font-lg font-bold">
            Antenatal Care (Summary)
          </h1>
          <div className="flex flex-col gap-y-2">
            <div className="text-medium font-semibold py-2">Basic Details</div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Date of Registration</div>
                <input
                  type="datetime-local"
                  value={ancDetails.dateOfRegistration}
                  onChange={(e) => handleGeneralDetailsChange("dateOfRegistration", e.target.value)}
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              {/* <div className="flex flex-col w-[33%] gap-y-1">
                <div>Time of first examination</div>
                <input
                  type="time"
                  value={ancDetails.firstExamTime}
                  onChange={(e) => handleGeneralDetailsChange("firstExamTime", e.target.value)}
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div> */}
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>UPT +ve Date</div>
                <input
                  type="datetime-local"
                  value={ancDetails.uptPositiveDate}
                  onChange={(e) => handleGeneralDetailsChange("uptPositiveDate", e.target.value)}
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              {/* <div className="flex flex-col w-[33%] gap-y-1">
                <div>Done By</div>
                <input
                  type="text"
                  value={ancDetails.doneBy}
                  onChange={(e) => handleGeneralDetailsChange("doneBy", e.target.value)}
                  placeholder="Done By"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div> */}
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>ID Number</div>
                <input
                  type="text"
                  value={ancDetails.idNo}
                  onChange={(e) => handleGeneralDetailsChange("idNo", e.target.value)}
                  placeholder="ID Number"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              {/* <div className="flex flex-col w-[33%] gap-y-1">
                <div>Pregnant Name</div>
                <input
                  type="text"
                  value={ancDetails.pregnantName}
                  onChange={(e) => handleGeneralDetailsChange("pregnantName", e.target.value)}
                  placeholder="Pregnant Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div> */}
              {/* <div className="flex flex-col w-[33%] gap-y-1">
                <div>Age</div>
                <input
                  type="text"
                  value={ancDetails.age}
                  onChange={(e) => handleGeneralDetailsChange("age", e.target.value)}
                  placeholder="Age"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div> */}
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Husband Name</div>
                <input
                  type="text"
                  value={ancDetails.husbandName}
                  onChange={(e) => handleGeneralDetailsChange("husbandName", e.target.value)}
                  placeholder="Husband Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Hamlet, Mandal</div>
                <input
                  type="text"
                  value={ancDetails.hamletMandal}
                  onChange={(e) => handleGeneralDetailsChange("hamletMandal", e.target.value)}
                  placeholder="Hamlet, Mandal"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Contact Number</div>
                <input
                  type="text"
                  value={ancDetails.contactNo}
                  onChange={(e) => handleGeneralDetailsChange("contactNo", e.target.value)}
                  placeholder="Contact Number"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
          </div>
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>CHW & Supervisor Name</div>
              <input
                type="text"
                value={ancDetails.chwSupervisorName}
                onChange={(e) => handleGeneralDetailsChange("chwSupervisorName", e.target.value)}
                placeholder="CHW & Supervisor Name"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Pregnant (GPLAD)</div>
              <input
                type="text"
                value={ancDetails.pregnantGPLAD}
                onChange={(e) => handleGeneralDetailsChange("pregnantGPLAD", e.target.value)}
                placeholder="Pregnant (GPLAD)"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
          </div>
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Previous Delivery- Normal</div>
              <input
                type="text"
                value={ancDetails.prevDelNormal}
                onChange={(e) => handleGeneralDetailsChange("prevDelNormal", e.target.value)}
                placeholder="Previous Delivery- Normal"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Previous Delivery- LSCS</div>
              <input
                type="text"
                value={ancDetails.prevDelLSCS}
                onChange={(e) => handleGeneralDetailsChange("prevDelLSCS", e.target.value)}
                placeholder="Previous Delivery- LSCS"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
          </div>
          <div className="text-medium font-semibold py-2">Previous Children</div>
          <PreviousChildrenTable
            examinations={ancDetails?.prevChildren}
            handleExamChange={handlePreviousChildrenChange}
            existingExamsCount={0}
          />
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>LMP</div>
              <input
                type="text"
                value={ancDetails.lmp}
                onChange={(e) => handleGeneralDetailsChange("lmp", e.target.value)}
                placeholder="LMP"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>EDD</div>
              <input
                type="text"
                value={ancDetails.edd}
                onChange={(e) => handleGeneralDetailsChange("edd", e.target.value)}
                placeholder="EDD"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Scan EDD</div>
              <input
                type="text"
                value={ancDetails.scanEdd}
                onChange={(e) => handleGeneralDetailsChange("scanEdd", e.target.value)}
                placeholder="Scan EDD"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
          </div>

          <div className="text-large font-semibold py-2">
            Visit Details & Follow-Up
          </div>
          <VisitDetailsTable 
            examinations={ancDetails.visitDetails} 
            handleExamChange={handleVisitsChange}
          />

          <div className="text-large font-semibold py-2">
            Delivery & Baby Details
          </div>
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Delivery Date</div>
              <input
                type="date"
                value={ancDetails.deliveryBabyDetails.dileveryDate}
                onChange={(e) => handleDeliveryDetailsChange("dileveryDate", e.target.value)}
                placeholder="date"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Delivery Time</div>
              <input
                type="time"
                value={ancDetails.deliveryBabyDetails.dileveryTime}
                onChange={(e) => handleDeliveryDetailsChange("dileveryTime", e.target.value)}
                placeholder="time"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Place</div>
              <input
                type="text"
                value={ancDetails.deliveryBabyDetails.place}
                onChange={(e) => handleDeliveryDetailsChange("place", e.target.value)}
                placeholder="Place"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
          </div>
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Gender</div>
              <Select
                options={GENDER}
                value={ancDetails.deliveryBabyDetails.gender}
                onChange={(value) => handleDeliveryDetailsChange("gender", value.target.value)}
                name="gender"
                openTopPosition="top-2"
                closeTopPosition="top-2"
                placeholder="Select Gender"
                upIcon={faAngleUp}
                downIcon={faAngleDown}
                className="border w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Age</div>
              <input
                type="number"
                value={ancDetails.deliveryBabyDetails.age}
                onChange={(e) => handleDeliveryDetailsChange("age", Number(e.target.value))}
                placeholder="Age"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Weight</div>
              <div className="flex">
                <input
                  name="weight"
                  value={ancDetails.deliveryBabyDetails.weight}
                  onChange={(e) => handleDeliveryDetailsChange("weight", Number(e.target.value))}
                  type="number"
                  placeholder="Weight"
                  className="border border-r-0 rounded-r-none w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
                <input
                  className="border w-10 border-l-0 rounded-l-none bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB]"
                  type="text"
                  value="Kg"
                  readOnly
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col w-[33%] pt-2">
            <div className="pt-3 pb-1">Cry?</div>
            <div className="flex gap-x-2">
              <div className="flex gap-x-1">
                <input 
                  type="radio" 
                  checked={ancDetails.deliveryBabyDetails.cry === true}
                  onChange={() => handleDeliveryDetailsChange("cry", true)}
                />
                <label>Yes</label>
              </div>
              <div className="flex gap-x-1">
                <input 
                  type="radio" 
                  checked={ancDetails.deliveryBabyDetails.cry === false}
                  onChange={() => handleDeliveryDetailsChange("cry", false)}
                />
                <label>No</label>
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full pt-2">
            <div className="pt-3 pb-1">Family Planning</div>
            <div className="flex gap-x-2 w-full">
              <div className="flex gap-x-1 w-full">
                <input
                  type="text"
                  value={ancDetails.deliveryBabyDetails.familyPlanning}
                  onChange={(e) => handleDeliveryDetailsChange("familyPlanning", e.target.value)}
                  placeholder="Family Planning"
                  className="border rounded w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col w-full pt-2">
            <div className="pt-3 pb-1">Remarks</div>
            <div className="flex gap-x-2 w-full">
              <div className="flex gap-x-1 w-full">
                <input
                  type="text"
                  value={ancDetails.deliveryBabyDetails.remarks}
                  onChange={(e) => handleDeliveryDetailsChange("remarks", e.target.value)}
                  placeholder="Remarks"
                  className="border rounded w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
          </div>
          <div className="flex gap-5 justify-end py-5">
            <TertiaryButton
              buttonName="Reset"
              width="w-fit"
              onClick={onReset}
            />
            <PrimaryButton buttonName="Submit" width="w-fit" onClick={handleSubmitClick} />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddAncCard;