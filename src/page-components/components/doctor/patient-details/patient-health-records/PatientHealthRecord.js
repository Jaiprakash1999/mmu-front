import React, { useState } from "react";
// import AvailableRecords from "./available-record/AvailableRecords";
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
import MpcRecord from "./mpc-card/MpcRecord";
import AddBaselineDetail from "./mpc-card/AddBaselineDetails";
import AddIDoKit from "./mpc-card/AddIDoKit";
import AddAntenatalCare from "./mpc-card/AddAntenatalCare";
import AddPostNatalCare from "./mpc-card/AddPostNatalCare";
import AddCareOfBaby from "./mpc-card/AddCareOfBaby";
import AncRecord from "./anc-card/AncRecord";
import AddAncCard from "./anc-card/AddAncCard";

const PatientHealthRecord = ({ getWellnessRecord = () => {} }) => {
  const [isCareDropDown, setIsCareDropDown] = useState(false);
  const [activeHealthTab, setActiveHealthTab] = useState("");
  const [mcpRecordCount, setMcpRecordCount] = useState(0);
  const [ancCardCount, setAncCardCount] = useState(0);
  const [mcpCardClicked, setMcpCardClicked] = useState(false)
  const [mcpRecord, setMcpRecord] = useState({
    patientId: 1
  });
  const MODAL_COMPONENT_MAPPING = {
    vitals_record: AddWellnessRecord,
    health_document: AddHealthDocument,
    add_immunisation_record: AddImmunisationRecord,
    op_consultation: AddOPconsultation,
    diagnostic_report: AddDiagnosticReport,
    discharge_summary: AddDischargeSummary,
    baseline_details: AddBaselineDetail,
    i_do_kit: AddIDoKit,
    antenatal_care: AddAntenatalCare,
    post_natal_care: AddPostNatalCare,
    care_of_baby: AddCareOfBaby,
    anc_card: AddAncCard,
  };
  const handleCloseMcpCard = () => {
    setMcpRecordCount(mcpRecordCount-1);
    setMcpCardClicked(false);
    setActiveHealthTab("")
  }
  const MODAL_COMPONENT_PROPS_MAPPING = {
    vitals_record: { getWellnessRecord },
    baseline_details: {mcpCardClicked, mcpRecord, setMcpRecord},
    i_do_kit: {mcpCardClicked, mcpRecord, setMcpRecord},
    antenatal_care: {mcpCardClicked, mcpRecord, setMcpRecord},
    post_natal_care: {mcpCardClicked, mcpRecord, setMcpRecord},
    care_of_baby: {setMcpCardClicked, handleCloseMcpCard, mcpRecord, setMcpRecord},
  };

  const SubmitRecordComponent =
    MODAL_COMPONENT_MAPPING[activeHealthTab] || null;

  const submitRecordComponentProps =
    MODAL_COMPONENT_PROPS_MAPPING[activeHealthTab] || null;

  const { prescriptionData, vitalData, isRecordLoading, getAvailableRecord } =
    useGetAvailableRecord();

  const handleMcpRecordClick = () =>{
    setMcpRecordCount(mcpRecordCount+1);
    console.log("clicked", mcpRecordCount)

  }
  const handleAncCardClick = () =>{
    setAncCardCount(ancCardCount+1);
  }

  return (
    <div>
      <div className="flex mb-3 justify-between items-center">
        <div className="text-[#2D2E33] font-medium">Health Records</div>
        <div className="flex gap-5 items-center">
          <div>
            <button
              onClick={() => setIsCareDropDown((prev) => !prev)}
              className="active:bg-[#1C64F2] px-4 w-48 gap-3 h-10 disabled:border-[#C6C7C9] flex items-center hover:border-2 hover:border-[#4C6AF7] border justify-center disabled:border disabled:bg-[#F9FAFB] disabled:text-[#A2A3A7]  border-[#4C6AF7] item-center py-2 rounded-lg text-sm text-[#4C6AF7]"
            >
              <span> Add New Document</span>
              <span>
                <FontAwesomeIcon
                  icon={isCareDropDown ? faAngleUp : faAngleDown}
                />
              </span>
            </button>

            {isCareDropDown && (
              <div className="absolute">
                <HealthRecordButton setActiveHealthTab={setActiveHealthTab} handleMcpRecordClick={handleMcpRecordClick} handleAncCardClick={handleAncCardClick} setMcpCardClicked={setMcpCardClicked}/>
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
              <WellnessRecords WellnessRecord={vitalData} />
              <PrescriptionRecord Prescription={prescriptionData} />
              <MpcRecord mcpRecordCount={mcpRecordCount} setActiveHealthTab={setActiveHealthTab}/>
              <AncRecord ancCardCount={ancCardCount} setActiveHealthTab={setActiveHealthTab}/>
            </div>
          )}
        </div>
        {/* <AvailableRecords
        setActiveHealthTab={setActiveHealthTab}
        availableRecordData={availableRecordData}
        isRecordLoading={isRecordLoading}
        getAvailableRecord={getAvailableRecord}
        careContextsId={careContextsId}
        setCareContextsId={setCareContextsId}
      /> */}

        {/* <RequestedRecord /> */}

        {SubmitRecordComponent ? (
          <SubmitRecordComponent
            activeHealthTab={activeHealthTab}
            setActiveHealthTab={setActiveHealthTab}
            getAvailableRecord={getAvailableRecord}
            {...submitRecordComponentProps}
          />
        ) : null}
      </div>
    </div>
  );
};

export default PatientHealthRecord;
