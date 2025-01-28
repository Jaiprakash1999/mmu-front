import React, { useState } from "react";
import AddWellnessRecord from "./wellness-record/AddWellnessRecord";
import AddHealthDocument from "./health-document/AddHealthDocument";
import AddImmunisationRecord from "./immunisation/AddImmunisationRecord";
import AddOPconsultation from "./op-consultation/AddOPconsultation";
import AddDiagnosticReport from "./diagnostic-report/AddDiagnosticReport";
import AddDischargeSummary from "./discharge-summary/AddDischargeSummary";
import useGetAvailableRecord from "../patient-health-records/hooks/useGetAvailableRecord";
import WellnessRecords from "./wellness-record/WellnessRecords";
import PrescriptionRecord from "./prescription/PrescriptionRecord";
import Skeleton from "react-loading-skeleton";
import HealthRecordButton from "./HealthRecordButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import SelectedPrescription from "../../patient-details/patient-health-records/prescription/SelectedPrescription";
import { useTranslation } from "react-i18next";
import { ToastContainer } from "react-toastify";

const PatientHealthRecord = ({
  getWellnessRecord = () => {},
  wellnessData = [],
  isWellDataLoading = false,
}) => {
  const { t } = useTranslation();
  const [isCareDropDown, setIsCareDropDown] = useState(false);
  const [activeHealthTab, setActiveHealthTab] = useState("");
  const [selectedRecord, setSelectedRecord] = useState({});
  const [isEditable, setIsEditable] = useState(true);

  const MODAL_COMPONENT_MAPPING = {
    vitals_record: AddWellnessRecord,
    health_document: AddHealthDocument,
    add_immunisation_record: AddImmunisationRecord,
    op_consultation: AddOPconsultation,
    diagnostic_report: AddDiagnosticReport,
    discharge_summary: AddDischargeSummary,
    prescription: SelectedPrescription,
  };

  const MODAL_COMPONENT_PROPS_MAPPING = {
    vitals_record: { getWellnessRecord },
  };

  const SubmitRecordComponent =
    MODAL_COMPONENT_MAPPING[activeHealthTab] || null;

  const submitRecordComponentProps =
    MODAL_COMPONENT_PROPS_MAPPING[activeHealthTab] || null;

  const { prescriptionData, vitalData, isRecordLoading, getAvailableRecord } =
    useGetAvailableRecord();

  const handleSelectedData = (selectedData, recordName) => {
    setSelectedRecord(selectedData);
    setActiveHealthTab(recordName);
    setIsEditable(false);
  };

  return (
    <div>
      <ToastContainer />
      <div className="flex mb-3 justify-between items-center">
        <div className="text-[#2D2E33] font-medium">{t("Health Records")}</div>
        <div className="flex gap-5 items-center">
          <div>
            <button
              onClick={() => setIsCareDropDown((prev) => !prev)}
              className="active:bg-[#1C64F2] px-4 w-48 gap-3 h-10 disabled:border-[#C6C7C9] flex items-center hover:border-2 hover:border-[#4C6AF7] border justify-center disabled:border disabled:bg-[#F9FAFB] disabled:text-[#A2A3A7]  border-[#4C6AF7] item-center py-2 rounded-lg text-sm text-[#4C6AF7]"
            >
              <span>{t("Add New Document")}</span>
              <span>
                <FontAwesomeIcon
                  icon={isCareDropDown ? faAngleUp : faAngleDown}
                />
              </span>
            </button>

            {isCareDropDown && (
              <div className="absolute">
                <HealthRecordButton setActiveHealthTab={setActiveHealthTab} />
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="bg-[#F9FAFB] text-[#697789] py-3 rounded px-5 grid grid-cols-5">
        <div>Record Type</div>
        <div>S.NO.</div>
        <div>Record Name</div>
        <div>Created BY</div>
        <div>Created ON</div>
      </div>
      <div className="text-sm">
        <div>
          {isRecordLoading ? (
            <Skeleton width={100} />
          ) : (
            <div>
              {wellnessData.length > 0 && (
                <WellnessRecords
                  vitalData={wellnessData}
                  isWellDataLoading={isWellDataLoading}
                  handleSelectedData={handleSelectedData}
                />
              )}
              <PrescriptionRecord
                prescriptionData={prescriptionData}
                isRecordLoading={isRecordLoading}
                handleSelectedData={handleSelectedData}
              />
            </div>
          )}
        </div>

        {SubmitRecordComponent ? (
          <SubmitRecordComponent
            activeHealthTab={activeHealthTab}
            setActiveHealthTab={setActiveHealthTab}
            selectedRecord={selectedRecord}
            setSelectedRecord={setSelectedRecord}
            isEditable={isEditable}
            setIsEditable={setIsEditable}
            {...submitRecordComponentProps}
          />
        ) : null}
      </div>
    </div>
  );
};

export default PatientHealthRecord;
