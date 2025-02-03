import React from "react";
import SecondaryButton from "../../../../common-components/Buttons/SecondaryButton";

const HealthRecordButton = ({ setActiveHealthTab = () => {}, handleMcpRecordClick = () => {} , handleAncCardClick = () => {}, setMcpCardClicked = () => {}}) => {
  const handleMcpButtonClick = () => {
    setMcpCardClicked(true);
    setActiveHealthTab("baseline_details");
    handleMcpRecordClick();
  };
  const handleAncButtonClick = () => {
    setActiveHealthTab("anc");
    handleAncCardClick();
  }
  return (
    <div
      className="bg-white p-4 rounded-lg text-sm overflow-x-scroll"
      style={{ boxShadow: "0px 0px 4px rgba(0, 0, 0, 0.1)" }}
    >
      <div className="text-[#2D2E33] font-medium mb-2">Add New Record:</div>
      <div className="flex flex-col gap-2">
        <SecondaryButton
          onClick={() => setActiveHealthTab("vitals_record")}
          width="min-w-40"
          showIcon
          buttonName="Vitals Form"
          paddingX=""
        />
        <SecondaryButton
          width="min-w-40"
          onClick={handleMcpButtonClick}
          showIcon
          buttonName="MCP Card"
          paddingX=""
        />
        <SecondaryButton
          onClick={handleAncCardClick}
          showIcon
          buttonName="ANC Card"
          width="min-w-40"
          paddingX=""
        />
        <SecondaryButton
          showIcon
          onClick={() => setActiveHealthTab("prescription")}
          buttonName="Prescription"
          width="min-w-40"
          paddingX=""
        />
      </div>
    </div>
  );
};

export default HealthRecordButton;
