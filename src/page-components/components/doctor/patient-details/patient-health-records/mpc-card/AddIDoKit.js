import React, { useState } from "react";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import Modal from "../../../../../common-components/Modal";
import DynamicTable from "../../../../../common-components/DynamicTable";
import DynamicTable1 from "../../../../../common-components/DynamicTable1";
import MpcRecord from "./MpcRecord";

const AddIDoKit = ({ setActiveHealthTab = () => {}, activeHealthTab, mcpCardClicked, mcpRecord,setMcpRecord }) => {
  console.log(mcpRecord);
  const [idoKitData, setIdoKitData] = useState([]);
  const [additionalData, setAdditionalData] = useState({
    warmBagForNewborn: "",
    albendazoleSecondTrimester: "",
  });

  const handleDynamicTableChange = (data) => {
    setIdoKitData(data);
  };

  const handleDynamicTable1Change = (data) => {
    setAdditionalData(data);
  };

  const handleNextClick = () => {
    console.log({
      idoKits: idoKitData,
      ...additionalData,
    });
    setMcpRecord((prevState) => ({
      ...prevState,  
      idoKits: [...(prevState.idoKits || []), ...idoKitData], // Retains old idoKits and adds new ones
      ...additionalData // Updates additional fields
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
          <h1 className="text-[#2D2E33 text-base fle text-center font-medium">
            I-DO Kit (Nutrition Powder, IFA & Calcium etc.)
          </h1>
          <div className="flex flex-col">
            <div className="pt-2 font-bold text-lg">I-Do Kit</div>
            <DynamicTable onChange={handleDynamicTableChange} />
            <DynamicTable1 onChange={handleDynamicTable1Change} />
          </div>
          <div className="flex gap-5 justify-end">
            <TertiaryButton
              buttonName="Reset"
              width="w-fit"
              onClick={() => {
                setIdoKitData([]);
                setAdditionalData({
                  warmBagForNewborn: "",
                  albendazoleSecondTrimester: "",
                });
              }}
            />
            {mcpCardClicked ? (
              <PrimaryButton buttonName="Next" width="w-fit" onClick={handleNextClick} />
            ) : (
              <PrimaryButton
                buttonName="Submit"
                width="w-fit"
                // onClick={() => {
                //   console.log({
                //     idoKits: idoKitData,
                //     ...additionalData,
                //   });
                // }}
                onClick={()=>{setActiveHealthTab("antenatal_care")}}
              />
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddIDoKit;
