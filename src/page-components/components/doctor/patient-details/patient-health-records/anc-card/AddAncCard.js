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

const AddAncCard = ({ setActiveHealthTab = () => {}, activeHealthTab }) => {
  const [antenatalCareDetails, setAntenatalCareDetails] = useState({});

  const columns = ["Heart", "Lungs", "Breasts(chek for  inverted nipple) "];
  const row = [[]];

  const onReset = () => {};

  const handleAntenatalCareDetails = (e) => {
    const { name, value } = e.target || {};
    setAntenatalCareDetails((prev) => ({ ...prev, [name]: value }));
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
                  type="date"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.dateOfBirth}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Date of Delivery"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Time of first examination</div>
                <input
                  type="time"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Place of Delivery"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>UPT +ve Date</div>
                <input
                  type="date"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.dateOfBirth}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Date of Delivery"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Done By</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="First breastfeed Date"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>ID Number</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.dateOfBirth}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="ID Number"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Pregnant Name</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Pregnant Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Age</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Age"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Husband Name</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.dateOfBirth}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Husband Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Hamlet, Mandal</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Contact Number</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Contact Number"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
          </div>
          {/* <div className="flex gap-5 justify-end py-5">
            <TertiaryButton
              buttonName="Reset"
              width="w-fit"
              onClick={onReset}
            />
            <PrimaryButton buttonName="Submit" width="w-fit" />
          </div> */}
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>CHW & Supervisor Name</div>
              <input
                type="text"
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
                placeholder="Name"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Pregnant (GPLAD)</div>
              <input
                type="text"
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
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
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
                placeholder="Previous Delivery- Normal"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Previous Delivery- LSCS</div>
              <input
                type="text"
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
                placeholder="Previous Delivery- LSCS"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
          </div>
          <div className="text-medium font-semibold py-2">
            Previous Children
          </div>
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>LMP</div>
              <input
                type="text"
                name="motherName"
                //   value={baselineDetails.birthRecord.dateOfBirth}
                //   onChange={handleBaselineDetailChange}
                placeholder="ID Number"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>EDD</div>
              <input
                type="text"
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
                placeholder="Name"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Scan EDD</div>
              <input
                type="text"
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
                placeholder="Age"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
          </div>
          {/* <div className="text-medium font-semibold py-2">
            Medical History and Current Status
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Weight</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.dateOfBirth}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Weight"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Height</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Height"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Temperature</div>
                <input
                  type="text"
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Temperature"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div> */}

          <div className="text-large font-semibold py-2">
            Visit Details & Follow-Up
          </div>
          <div className="text-large font-semibold py-2">
            Delivery & Baby Details
          </div>
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Delivery Date</div>
              <input
                type="date"
                name="motherName"
                //   value={baselineDetails.birthRecord.dateOfBirth}
                //   onChange={handleBaselineDetailChange}
                placeholder="date"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Delivery Time</div>
              <input
                type="time"
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
                placeholder="time"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Place</div>
              <input
                type="text"
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
                placeholder="Place"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
          </div>
          <div className="flex w-full gap-x-1 pt-2">
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Gender</div>
              <Select
                options={formatArray(GENDER)}
                name="lungs"
                openTopPosition="top-2"
                closeTopPosition="top-2"
                // onChange={handleBaselineDetailChange}
                placeholder="Lungs "
                upIcon={faAngleUp}
                readOnly
                downIcon={faAngleDown}
                className="border  w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Age</div>
              <input
                type="text"
                name="motherName"
                //   value={baselineDetails.birthRecord.childName}
                //   onChange={handleBaselineDetailChange}
                placeholder="Age"
                className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex flex-col w-[33%] gap-y-1">
              <div>Weight</div>
              <div className="flex">
                <input
                  name="weight"
                  // value={baselineDetails.birthRecord.birthWeight}
                  // onChange={handleBaselineDetailChange}
                  type="text"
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
                <input type="radio" />
                <label>Yes</label>
              </div>
              <div className="flex gap-x-1">
                <input type="radio" />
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
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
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
                  name="motherName"
                  //   value={baselineDetails.birthRecord.childName}
                  //   onChange={handleBaselineDetailChange}
                  placeholder="Remarks"
                  className="border rounded w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddAncCard;
