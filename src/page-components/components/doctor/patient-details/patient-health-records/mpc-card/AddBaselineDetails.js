import React, { useState, useEffect } from "react";
import Modal from "../../../../../common-components/Modal";
import Select from "../../../../../common-components/Select";
import { GENDER } from "../../../../../constants/Constant";
import { formatArray } from "../../../../../utils/formateArray";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import { useSelector } from "react-redux";

const AddBaselineDetail = ({ 
  setActiveHealthTab = () => {},
  activeHealthTab,
  mcpCardClicked,
  mcpRecord,
  setMcpRecord,
  selectedRecord = {},
  setSelectedRecord,
}) => {
  const patientData = useSelector((state) => state.patientDetails);
  const hasSelectedData = Object.keys(selectedRecord).length > 0;

  const initialState = {
    isHighPregnancyRisk: null,
    fatherName: "",
    fatherAge: null,
    fatherMobileNumber: "",
    notes: "",
    motherId: "",
    bankName: "",
    accountNumber: "",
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
    instituteIdentification: {
      anmName: "",
      anmContact: "",
      chwName: "",
      chwContact: "",
      phcName: "",
      hospitalName: "",
      referralTo: "",
    }
  };

  const [baselineDetails, setBaselineDetails] = useState(
    hasSelectedData ? { ...initialState, ...selectedRecord } : initialState
  );

  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (hasSelectedData) {
      setBaselineDetails({ ...initialState, ...selectedRecord });
    }
  }, [selectedRecord]);

  const validateField = (name, value) => {
    switch (name) {
      case 'fatherName':
        return /^[A-Za-z\s]+$/.test(value) ? null : 'Only alphabetic characters allowed';
      case 'fatherAge':
        return value >= 10 && value <= 150 ? null : 'Age must be between 10 and 150';
      case 'fatherMobileNumber':
        return /^[6-9]\d{9}$/.test(value) ? null : 'Mobile number must be 10 digits starting with 6, 7, 8, or 9';
      case 'accountNumber':
        return /^\d{11,16}$/.test(value) ? null : 'Account number must be 11-16 digits';
      case 'ifscCode':
        return value.length === 11 ? null : 'IFSC code must be exactly 11 characters';
      default:
        return null;
    }
  };

  const updateNestedState = (path, value) => {
    if (hasSelectedData) return; // Prevent updates if data is from selectedRecord
    
    const error = validateField(path.split('.').pop(), value);
    
    setValidationErrors(prev => ({
      ...prev,
      [path]: error
    }));
    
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

  const onReset = () => {
    if (!hasSelectedData) {
      setBaselineDetails(initialState);
      setValidationErrors({});
    }
  };

   const handleNextClick = () => {
    // Validate all relevant fields before proceeding
    const fieldsToValidate = [
      'fatherName',
      'fatherAge',
      'fatherMobileNumber',
      'accountNumber',
      'ifscCode'
    ];
    
    const newErrors = {};
    fieldsToValidate.forEach(field => {
      let value = baselineDetails[field];
      if (value !== null && value !== undefined && value !== '') {
        const error = validateField(field, value);
        if (error) newErrors[field] = error;
      }
    });
    
    setValidationErrors(newErrors);
    
    // Only proceed if there are no validation errors
    if (Object.keys(newErrors).length === 0) {
      setMcpRecord((prevState) => ({
        ...prevState,  
        ...baselineDetails
      }));
      setActiveHealthTab("i_do_kit");
    }
  };
  // Helper function to determine if a field should be readonly
  const isReadOnly = (fieldPath) => {
    if (!hasSelectedData) return false;
    
    const keys = fieldPath.split('.');
    let value = selectedRecord;
    
    for (const key of keys) {
      if (!value || !value.hasOwnProperty(key)) return false;
      value = value[key];
    }
    
    return true;
  };

  const handleClose = () => {
    setActiveHealthTab("")
    setSelectedRecord("")
  }

  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "baseline_details" ? true : false}
        onClose={handleClose}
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
                disabled={isReadOnly("isHighPregnancyRisk")}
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
                disabled={isReadOnly("isHighPregnancyRisk")}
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
                  disabled
                  name="motherName"
                  value={patientData.name}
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
                  value={patientData.age}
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
                  value={patientData.phoneNumber}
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
                  disabled={isReadOnly("fatherName")}
                  placeholder="Father's Name"
                   className={`border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3 ${validationErrors.fatherName ? 'border-red-500' : ''}`}
                  />
                  {validationErrors.fatherName && (
                    <div className="text-red-500 text-xs mt-1">{validationErrors.fatherName}</div>
                  )}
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
                  disabled={isReadOnly("fatherAge")}
                  placeholder="Father's Name"
                  className={`border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3 ${validationErrors.fatherAge ? 'border-red-500' : ''}`}
                  />
                  {validationErrors.fatherAge && (
                    <div className="text-red-500 text-xs mt-1">{validationErrors.fatherAge}</div>
                  )}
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
                  disabled={isReadOnly("fatherMobileNumber")}
                  placeholder="Father's Name"
                  className={`border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3 ${validationErrors.fatherMobileNumber ? 'border-red-500' : ''}`}
                  />
                  {validationErrors.fatherMobileNumber && (
                    <div className="text-red-500 text-xs mt-1">{validationErrors.fatherMobileNumber}</div>
                  )}
              </div>
            </div>
            <div className="flex flex-col w-full gap-y-1 pt-2">
              <div>Notes</div>
              <input
                type="text"
                name="notes"
                disabled={isReadOnly("notes")}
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
                <div>Mother's ID No.</div>
                <input
                  type="text"
                  name="motherId"
                  value={baselineDetails.motherId}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  disabled={isReadOnly("motherId")}
                  placeholder="Mother's ID No."
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Bank & Branch Name</div>
                <input
                  type="text"
                  name="bankName"
                  disabled={isReadOnly("bankName")}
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
                  disabled={isReadOnly("accountNumber")}
                  value={baselineDetails.accountNumber}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Please enter your Account Number "
                  className={`border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3 ${validationErrors.accountNumber ? 'border-red-500' : ''}`}
                  />
                  {validationErrors.accountNumber && (
                    <div className="text-red-500 text-xs mt-1">{validationErrors.accountNumber}</div>
                  )}
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>IFSC Code</div>
                <input
                  type="text"
                  name="ifscCode"
                  disabled={isReadOnly("ifscCode")}
                  value={baselineDetails.ifscCode}
                  onChange={(e) =>
                    updateNestedState(e.target.name, e.target.value)
                  }
                  placeholder="Please enter your IFSC code"
                  className={`border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3 ${validationErrors.ifscCode ? 'border-red-500' : ''}`}
                  />
                  {validationErrors.ifscCode && (
                    <div className="text-red-500 text-xs mt-1">{validationErrors.ifscCode}</div>
                  )}
              </div>
            </div>
            <div className="text-normal font-bold py-4">PREGNANCY PERIOD</div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Date of Last Menstrual Period</div>
                <input
                  type="date"
                  name="pregnancyRecord.dateLastMenstrualPeriod"
                  disabled={isReadOnly("pregnancyRecord.dateLastMenstrualPeriod")}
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
                  disabled={isReadOnly("pregnancyRecord.expectedDateOfDelivery")}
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
                  disabled={isReadOnly("pregnancyRecord.numberOfPreviousPregnancies")}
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
                  disabled={isReadOnly("pregnancyRecord.lastDeliveryAt")}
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
                  disabled={isReadOnly("pregnancyRecord.currentDelivery")}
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
                  disabled={isReadOnly("birthRecord.childName")}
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
                  disabled={isReadOnly("birthRecord.dateOfBirth")}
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
                    disabled={isReadOnly("birthRecord.birthWeightInKg")}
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
                  disabled={isReadOnly("birthRecord.birthRegistrationNumber")}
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
                  disabled={isReadOnly("birthRecord.childIdNumber")}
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
                  disabled={isReadOnly("instituteIdentification.anmName")}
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
                  disabled={isReadOnly("instituteIdentification.anmContact")}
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
                  disabled={isReadOnly("instituteIdentification.chwName")}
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
                  disabled={isReadOnly("instituteIdentification.chwContact")}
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
                  disabled={isReadOnly("instituteIdentification.phcName")}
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
                  disabled={isReadOnly("instituteIdentification.hospitalName")}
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
                  disabled={isReadOnly("instituteIdentification.referralTo")}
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
