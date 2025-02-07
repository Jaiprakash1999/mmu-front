import React, { useEffect, useState } from "react";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import Modal from "../../../../../common-components/Modal";
import DynamicTable from "../../../../../common-components/DynamicTable";
import DynamicTable1 from "../../../../../common-components/DynamicTable1";
import MpcRecord from "./MpcRecord";

const AddIDoKit = ({ setActiveHealthTab = () => {}, activeHealthTab, mcpCardClicked, mcpRecord, setMcpRecord, selectedRecord = {} }) => {
  const hasSelectedData = Object.keys(selectedRecord).length > 0;
  
  const [idoKitData, setIdoKitData] = useState([]);
  const [additionalData, setAdditionalData] = useState({
    warmBagForNewborn: "",
    albendazoleSecondTrimester: "",
  });

  useEffect(() => {
    if (hasSelectedData) {
      setIdoKitData(selectedRecord.idoKits || []);
      setAdditionalData({
        warmBagForNewborn: selectedRecord.warmBagForNewborn || "",
        albendazoleSecondTrimester: selectedRecord.albendazoleSecondTrimester || "",
      });
    }
  }, [selectedRecord]);

  const handleDynamicTableChange = (data) => {
    if (!hasSelectedData) {
      setIdoKitData(data);
    }
  };

  const handleDynamicTable1Change = (data) => {
    if (!hasSelectedData) {
      setAdditionalData(data);
    }
  };

  const handleNextClick = () => {
    setMcpRecord((prevState) => ({
      ...prevState,
      idoKits: [...(prevState.idoKits || []), ...idoKitData],
      ...additionalData
    }));
    setActiveHealthTab("antenatal_care");
  };
  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "i_do_kit"}
        onClose={() => setActiveHealthTab("")}
        modalHeight="h-3/4"
        modalWidth="w-[80%]"
      >
        <div className="py-4 px-6">
          <h1 className="text-[#2D2E33] text-base text-center font-medium">
            I-DO Kit (Nutrition Powder, IFA & Calcium etc.)
          </h1>
          <div className="flex flex-col">
            <div className="pt-2 font-bold text-lg">I-Do Kit</div>
            <DynamicTable 
              onChange={handleDynamicTableChange} 
              initialData={idoKitData}
              readonly={hasSelectedData}
            />
            <DynamicTable1 
              onChange={handleDynamicTable1Change}
              initialData={additionalData}
              readonly={hasSelectedData}
            />
          </div>
          <div className="flex gap-5 justify-end">
            <TertiaryButton
              buttonName="Reset"
              width="w-fit"
              onClick={() => {
                if (!hasSelectedData) {
                  setIdoKitData([]);
                  setAdditionalData({
                    warmBagForNewborn: "",
                    albendazoleSecondTrimester: "",
                  });
                }
              }}
              disabled={hasSelectedData}
            />
            {mcpCardClicked ? (
              <PrimaryButton 
                buttonName="Next" 
                width="w-fit" 
                onClick={handleNextClick}
              />
            ) : (
              <PrimaryButton
                buttonName="Submit"
                width="w-fit"
                onClick={() => setActiveHealthTab("antenatal_care")}
                disabled={hasSelectedData}
              />
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddIDoKit;
