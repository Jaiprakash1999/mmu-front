import React from "react";
import SecondaryButton from "../../../../common-components/Buttons/SecondaryButton";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";

const HealthRecordButton = ({
  setActiveHealthTab = () => {},
  handleMcpRecordClick = () => {},
  handleAncCardClick = () => {},
  setMcpCardClicked = () => {},
}) => {
  const { t } = useTranslation();
  const location = useLocation();
  const { state = {} } = location || {};
  const { visit } = state || {};
  const handleMcpButtonClick = () => {
    setMcpCardClicked(true);
    setActiveHealthTab("baseline_details");
    handleMcpRecordClick();
  };
  const handleAncButtonClick = () => {
    setActiveHealthTab("anc_card");
    handleAncCardClick();
  };
  return (
    <div
      className="bg-white p-4 rounded-lg text-sm overflow-x-scroll"
      style={{ boxShadow: "0px 0px 4px rgba(0, 0, 0, 0.1)" }}
    >
      <div className="text-[#2D2E33] font-medium mb-2">
        {t("Add New Record")}:
      </div>
      <div className="flex flex-col gap-2">
        <SecondaryButton
          onClick={() => setActiveHealthTab("screening_form")}
          width="min-w-40"
          showIcon
          buttonName={t("Screening Form")}
          paddingX=""
        />
        {visit ? (
          <SecondaryButton
            onClick={() => setActiveHealthTab("vitals_record")}
            width="min-w-40"
            showIcon
            buttonName={t("Vitals Form")}
            paddingX=""
          />
        ) : null}
        <SecondaryButton
          onClick={() => setActiveHealthTab("vaccination_form")}
          width="min-w-40"
          showIcon
          buttonName={t("Vaccination Form")}
          paddingX=""
        />
        <SecondaryButton
          onClick={() => setActiveHealthTab("pergnancy_overview")}
          width="min-w-40"
          showIcon
          buttonName={t("Base Line & Pergnancy overview")}
          paddingX=""
        />

        <SecondaryButton
          onClick={() => setActiveHealthTab("antenatal_periodic_care")}
          width="min-w-40"
          showIcon
          buttonName={t("Antenatal Care")}
          paddingX=""
        />

        <SecondaryButton
          onClick={() => setActiveHealthTab("post_natal_care")}
          width="min-w-40"
          showIcon
          buttonName={t("Post Natal Care")}
          paddingX=""
        />

        <SecondaryButton
          width="min-w-40"
          onClick={handleMcpButtonClick}
          showIcon
          buttonName={t("MCP Card")}
          paddingX=""
        />
        <SecondaryButton
          onClick={handleAncButtonClick}
          showIcon
          buttonName={t("ANC Card")}
          width="min-w-40"
          paddingX=""
        />
        {/* <SecondaryButton
          showIcon
          onClick={() => setActiveHealthTab("create_prescription")}
          buttonName="Create Prescription"
          width="min-w-40"
          paddingX=""
        /> */}
      </div>
    </div>
  );
};

export default HealthRecordButton;
