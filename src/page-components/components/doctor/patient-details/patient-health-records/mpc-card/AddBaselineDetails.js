import React, { useState } from "react";
import Modal from "../../../../../common-components/Modal";
import Select from "../../../../../common-components/Select";
import { GENDER } from "../../../../../constants/Constant";
import { formatArray } from "../../../../../utils/formateArray";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";

const AddBaselineDetail = ({
  setActiveHealthTab = () => {},
  activeHealthTab,
  mcpCardClicked,
  mcpRecord,
  setMcpRecord
}) => {
  console.log(GENDER)
  const initialState = {
    isHighPregnancyRisk: null,
    // motherName: "",
    // motherAge: "",
    // motherMobileNumber: "",
    fatherName: "",
    fatherAge: null,
    fatherMobileNumber: "",
    notes: "",
    motherId: "",
    bankName: "",
    accountNumber:"",
    ifscCode: "",
    pregnancyRecord: {
      dateLastMenstrualPeriod: "",
      expectedDateOfDelivery: "",
      numberOfPreviousPregnancies: null,
      lastDeliveryAt: "",
      currentDelivery: "",
    },
    birthRecord: {
      childName: "",
      dateOfBirth: "",
      birthWeightInKg: null,
      gender: "",
      birthRegistrationNumber: "",
      childIdNumber: "",
    },
    instituteIdentification:{
      anmName:"",
      anmContact:"",
      chwName:"",
      chwContact:"",
      phcName: "",
      hospitalName: "",
      referralTo:"",
     }
  };

  const [baselineDetails, setBaselineDetails] = useState(initialState);

  const updateNestedState = (path, value) => {
    setBaselineDetails((prev) => {
      const keys = path.split(".");
      let obj = { ...prev };
      let ref = obj;

      keys.slice(0, -1).forEach((key) => {
        if (!ref[key]) ref[key] = {};
        ref = ref[key];
      });

      ref[keys[keys.length - 1]] = value;
      return obj;
    });
  };

  const onReset = () => setBaselineDetails(initialState);

  const handleNextClick = () => {
    console.log(baselineDetails);
    setMcpRecord((prevState) => ({
      ...prevState,  
      ...baselineDetails
    }));
    setActiveHealthTab("i_do_kit");
  }

  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "baseline_details" ? true : false}
        onClose={() => setActiveHealthTab("")}
        modalHeight="h-3/4"
        modalWidth="w-[80%]"
        // mcpCardClicked={mcpCardClicked}
      >
        <div className="py-4 px-6">
          <h1 className="text-[#2D2E33 text-base fle text-center  font-medium">
            Baseline Details and Pregnancy Overview
          </h1>
          <div className="flex flex-col gap-y-2">
            <div>Is Pregnancy Risk High?</div>
            <div className="flex items-center">
              <input
                type="radio"
                name="isHighPregnancyRisk"
                value="yes"
                checked={baselineDetails.isHighPregnancyRisk === true}
                onChange={(e) =>
                  updateNestedState("isHighPregnancyRisk", true)
                }
              />
              <label className="ml-2">Yes</label>

              <input
                className="ml-4"
                type="radio"
                name="isHighPregnancyRisk"
                value="no"
                checked={baselineDetails.isHighPregnancyRisk === false}
                onChange={(e) =>
                  updateNestedState("isHighPregnancyRisk",false)
                }
              />
              <label className="ml-2">No</label>
            </div>
            <div className="text-normal font-bold py-4">
              FAMILY IDENTIFICATION
            </div>
            <div className="flex w-full gap-x-1">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Mother's Name</div>
                <input
                  type="text"
                  readOnly
                  name="motherName"
                  // value={baselineDetails.motherName}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Mother's Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Mother's Age</div>
                <input
                  type="text"
                  name="motherAge"
                  readOnly
                  // value={baselineDetails.motherAge}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Mother's Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Mother's Mobile Number</div>
                <input
                  type="text"
                  name="motherMobileNumber"
                  readOnly
                  // value={baselineDetails.motherMobileNumber}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Mother's Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Father's Name</div>
                <input
                  type="text"
                  name="fatherName"
                  value={baselineDetails.fatherName}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Father's Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Father's Age</div>
                <input
                  type="number"
                  name="fatherAge"
                  value={baselineDetails.fatherAge}
                  onChange={(e) =>
                    updateNestedState(e.target.name, Number(e.target.value))
                  }
                  placeholder="Father's Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Father's Mobile Number</div>
                <input
                  type="text"
                  name="fatherMobileNumber"
                  value={baselineDetails.fatherMobileNumber}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Father's Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex flex-col w-full gap-y-1 pt-2">
              <div>Notes</div>
              <input
                type="text"
                name="notes"
                value={baselineDetails.notes}
                onChange={(e) =>
                  updateNestedState(e.target.name, e.target.value)
                }
                placeholder="Notes"
                className="border rounded w-[96%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
              />
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Mother's I.D. No.</div>
                <input
                  type="text"
                  name="motherId"
                  value={baselineDetails.motherId}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Mother's I.D. No."
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Bank & Branch Name</div>
                <input
                  type="text"
                  name="bankName"
                  value={baselineDetails.bankName}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Bank & Branch Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Account No.</div>
                <input
                  type="text"
                  name="accountNumber"
                  value={baselineDetails.accountNumber}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Account No. & IFSC Code"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>IFSC Code</div>
                <input
                  type="text"
                  name="ifscCode"
                  value={baselineDetails.ifscCode}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Account No. & IFSC Code"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="text-normal font-bold py-4">PREGNANCY PERIOD</div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Date of Last Menstrual Period</div>
                <input
                  type="date"
                  name="pregnancyRecord.dateLastMenstrualPeriod"
                  value={
                    baselineDetails.pregnancyRecord.dateLastMenstrualPeriod
                  }
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Date"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Expected Date of Delivery</div>
                <input
                  type="date"
                  name="pregnancyRecord.expectedDateOfDelivery"
                  value={baselineDetails.pregnancyRecord.expectedDateOfDelivery}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Date"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>No. of Pregnancies/ Previous Live Births</div>
                <input
                  type="number"
                  name="pregnancyRecord.numberOfPreviousPregnancies"
                  value={baselineDetails.pregnancyRecord.numberOfPreviousPregnancies}
                  onChange={(e) =>
                    updateNestedState(e.target.name, Number(e.target.value))
                  }
                  placeholder="No. of Pregnancies/ Previous Live Births"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Last Delivery conducted at</div>
                <input
                  type="text"
                  name="pregnancyRecord.lastDeliveryAt"
                  value={
                    baselineDetails.pregnancyRecord.lastDeliveryAt
                  }
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Last Delivery conducted at"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Current Delivery</div>
                <input
                  type="text"
                  name="pregnancyRecord.currentDelivery"
                  value={baselineDetails.pregnancyRecord.currentDelivery}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Current Delivery"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="text-normal font-bold py-4">BIRTH RECORD</div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Child's Name</div>
                <input
                  type="text"
                  name="birthRecord.childName"
                  value={baselineDetails.birthRecord.childName}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Child's Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Date of Birth</div>
                <input
                  type="date"
                  name="birthRecord.dateOfBirth"
                  value={baselineDetails.birthRecord.dateOfBirth}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Date of Birth"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Birth Weight</div>
                <div className="flex">
                  <input
                    name="birthRecord.birthWeightInKg"
                    value={baselineDetails.birthRecord.birthWeightInKg}
                    onChange={(e) =>
                      updateNestedState(e.target.name, Number(e.target.value))
                    }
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
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Gender</div>
                <Select
                        options={GENDER}
                        name="birthRecord.gender"
                        openTopPosition="top-2"
                        closeTopPosition="top-2"
                         onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                        placeholder="Gender "
                        upIcon={faAngleUp}
                        readOnly
                        downIcon={faAngleDown}
                        className="border  w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                      />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Birth Registration No.</div>
                <input
                  type="text"
                  name="birthRecord.birthRegistrationNumber"
                  value={baselineDetails.birthRecord.birthRegistrationNumber}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Birth Registration No."
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Child I.D. No.</div>
                <input
                  type="text"
                  name="birthRecord.childIdNumber"
                  value={baselineDetails.birthRecord.childIdNumber}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Child I.D. No."
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="text-normal font-bold py-4">INSTITUTIONAL IDENTIFICATION</div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>ANM</div>
                <input
                  type="text"
                  name="instituteIdentification.anmName"
                  value={baselineDetails.instituteIdentification.anmName}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="ANM Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>ANM Contact</div>
                <input
                  type="text"
                  name="instituteIdentification.anmContact"
                  value={baselineDetails.instituteIdentification.anmContact}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="ANM Contact"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>CHW</div>
                <input
                  type="text"
                  name="instituteIdentification.chwName"
                  value={baselineDetails.instituteIdentification.chwName}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="CHW Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>CHW Contact</div>
                <input
                  type="text"
                  name="instituteIdentification.chwContact"
                  value={baselineDetails.instituteIdentification.chwContact}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="CHW Contact"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>phc</div>
                <input
                  type="text"
                  name="instituteIdentification.phcName"
                  value={baselineDetails.instituteIdentification.phcName}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="PHC Name"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>PHC Hospital</div>
                <input
                  type="text"
                  name="instituteIdentification.hospitalName"
                  value={baselineDetails.instituteIdentification.hospitalName}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="PHC Hospital"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Referral To</div>
                <input
                  type="text"
                  name="instituteIdentification.referralTo"
                  value={baselineDetails.instituteIdentification.referralTo}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Referral To"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
          </div>
          <div className="flex gap-5 justify-end">
            <TertiaryButton
              buttonName="Reset"
              width="w-fit"
              onClick={onReset}
            />
            {mcpCardClicked ? (
              <PrimaryButton
                buttonName="Next"
                width="w-fit"
                onClick={handleNextClick}
                // onClick={() => {
                //   console.log(baselineDetails);
                // }}
              />
            ) : (
              <PrimaryButton buttonName="Submit" width="w-fit" />
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddBaselineDetail;
