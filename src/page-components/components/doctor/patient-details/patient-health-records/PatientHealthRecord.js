import React, { useState } from "react";
import AddWellnessRecord from "./wellness-record/AddWellnessRecord";
import WellnessRecords from "./wellness-record/WellnessRecords";
import PrescriptionRecord from "./prescription/PrescriptionRecord";
import Skeleton from "react-loading-skeleton";
import HealthRecordButton from "./HealthRecordButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import SelectedPrescription from "../../patient-details/patient-health-records/prescription/SelectedPrescription";
import { useTranslation } from "react-i18next";
import { ToastContainer } from "react-toastify";
import useGetPrescription from "./hooks/useGetPrescription";
import AddBaselineDetail from "./mpc-card/AddBaselineDetails";
import AddIDoKit from "./mpc-card/AddIDoKit";
import AddAntenatalCare from "./mpc-card/AddAntenatalCare";
import AddPostNatalCare from "./mpc-card/AddPostNatalCare";
import AddCareOfBaby from "./mpc-card/AddCareOfBaby";
import AddAncCard from "./anc-card/AddAncCard";
import MpcRecord from "./mpc-card/MpcRecord";
import AncRecord from "./anc-card/AncRecord";
import useGetMcpRecord from "./hooks/useGetMcpRecord";
import ScreeningRecord from "./screening-form/ScreeningRecord";
import AddScreeningForm from "./screening-form/AddScreeningForm";
import useGetScreeningRecord from "./hooks/useGetScreeningRecord";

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

  const [mcpRecordCount, setMcpRecordCount] = useState(0);
  const [ancCardCount, setAncCardCount] = useState(0);
  const [mcpCardClicked, setMcpCardClicked] = useState(false);
  const [mcpRecord, setMcpRecord] = useState({
    patientId: 1,
  });

  const { prescriptionData, isPrescrLoading } = useGetPrescription();
  const { screeninData, isScreeningDataLoading, getScreeningData } =
    useGetScreeningRecord();
  const { mcpRecordData, isMcpLoading } = useGetMcpRecord();

  const MODAL_COMPONENT_MAPPING = {
    vitals_record: AddWellnessRecord,
    screening_form: AddScreeningForm,
    prescription: SelectedPrescription,
    baseline_details: AddBaselineDetail,
    i_do_kit: AddIDoKit,
    antenatal_care: AddAntenatalCare,
    post_natal_care: AddPostNatalCare,
    care_of_baby: AddCareOfBaby,
    anc_card: AddAncCard,
  };
  const handleCloseMcpCard = () => {
    setMcpRecordCount(mcpRecordCount - 1);
    setMcpCardClicked(false);
    setActiveHealthTab("");
  };
  const MODAL_COMPONENT_PROPS_MAPPING = {
    vitals_record: { getWellnessRecord },
    screening_form: { getScreeningData },
    baseline_details: { mcpCardClicked, mcpRecord, setMcpRecord },
    i_do_kit: { mcpCardClicked, mcpRecord, setMcpRecord },
    antenatal_care: { mcpCardClicked, mcpRecord, setMcpRecord },
    post_natal_care: { mcpCardClicked, mcpRecord, setMcpRecord },
    care_of_baby: {
      setMcpCardClicked,
      handleCloseMcpCard,
      mcpRecord,
      setMcpRecord,
    },
  };

  const SubmitRecordComponent =
    MODAL_COMPONENT_MAPPING[activeHealthTab] || null;

  const submitRecordComponentProps =
    MODAL_COMPONENT_PROPS_MAPPING[activeHealthTab] || null;

  const handleSelectedData = (selectedData, recordName) => {
    setSelectedRecord(selectedData);
    setActiveHealthTab(recordName);
    setIsEditable(false);
  };

  const handleMcpRecordClick = () => {
    setMcpRecordCount(mcpRecordCount + 1);
    console.log("clicked", mcpRecordCount);
  };
  const handleAncCardClick = () => {
    setAncCardCount(ancCardCount + 1);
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
              className="active:bg-[#1C64F2] px-4 w-fit gap-3 h-10 disabled:border-[#C6C7C9] flex items-center hover:border-2 hover:border-[#4C6AF7] border justify-center disabled:border disabled:bg-[#F9FAFB] disabled:text-[#A2A3A7]  border-[#4C6AF7] item-center py-2 rounded-lg text-sm text-[#4C6AF7]"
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
                <HealthRecordButton
                  setActiveHealthTab={setActiveHealthTab}
                  handleMcpRecordClick={handleMcpRecordClick}
                  handleAncCardClick={handleAncCardClick}
                  setMcpCardClicked={setMcpCardClicked}
                />
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="bg-[#F9FAFB] text-[#697789] py-3 rounded px-5 grid grid-cols-5">
        <div>{t("Record Type")}</div>
        <div>{t("S.NO.")}</div>
        <div>{t("Record Name")}</div>
        <div>{t("Created BY")}</div>
        <div>{t("Created ON")}</div>
      </div>
      <div className="text-sm">
        <div>
          {isPrescrLoading ? (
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
              {prescriptionData.length > 0 && (
                <PrescriptionRecord
                  prescriptionData={prescriptionData}
                  isRecordLoading={isPrescrLoading}
                  handleSelectedData={handleSelectedData}
                />
              )}
              {screeninData.length > 0 && (
                <ScreeningRecord
                  screeninData={screeninData}
                  isScreeningDataLoading={isScreeningDataLoading}
                  handleSelectedData={handleSelectedData}
                />
              )}
              {mcpRecordData.length > 0 && (
                <MpcRecord
                  mcpRecordData={mcpRecordData}
                  setActiveHealthTab={setActiveHealthTab}
                  isRecordLoading={isMcpLoading}
                  handleSelectedData={handleSelectedData}
                />
              )}

              <AncRecord
                ancCardCount={ancCardCount}
                setActiveHealthTab={setActiveHealthTab}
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
