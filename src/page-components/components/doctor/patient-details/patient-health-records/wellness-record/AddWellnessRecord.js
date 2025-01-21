import React, { useState } from "react";
import SecondaryButton from "../../../../../common-components/Buttons/SecondaryButton";
import FileUpload from "../../../../../../images/file_upload.svg";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import Modal from "../../../../../common-components/Modal";
import useAddWellnessRecord from "../hooks/useAddWellnessRecord";

const AddWellnessRecord = ({
  activeHealthTab,
  setActiveHealthTab = () => {},
  getWellnessRecord,
  getAvailableRecord,
}) => {
  const [wellnessRecordInfo, setWellnessRecordInfo] = useState({
    height: "",
    weight: "",
    temperature: "",
    pulseRate: "",
    bloodPressure: "",
    lungs: "",
    respiratoryRate: "",
    spo2: "",
  });

  const handleWellnessChange = (e) => {
    const { name, value } = e.target || {};
    setWellnessRecordInfo((prev) => ({ ...prev, [name]: value }));
  };

  const onReset = () => {
    setWellnessRecordInfo({
      height: "",
      weight: "",
      temperature: "",
      pulseRate: "",
      bloodPressure: "",
      lungs: "",
      respiratoryRate: "",
      spo2: "",
    });
  };

  const { isAddingWellness, onSubmittingWellness } = useAddWellnessRecord({
    wellnessRecordInfo,
    getWellnessRecord,
  });

  return (
    <div className="text-sm text-[#2D2E33">
      <Modal
        showModal={activeHealthTab === "wellness_record" ? true : false}
        onClose={() => setActiveHealthTab("")}
        modalHeight="min-h-1/2"
        modalWidth="w-[90%]"
      >
        <div className="py-4 px-6">
          <h1 className="text-[#2D2E33 text-base  font-medium">
            New Wellness Record
          </h1>
          <div className="flex py-4">
            <div className="w-full">
              <div className="mb-5">
                <h1 className="font-medium bg-[#ECECED] py-1 rounded ps-4">
                  Vitals
                </h1>
                <div className="flex ps-4 mt-2 justify-between flex-wrap">
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Height</div>
                    <div>
                      <input
                        type="text"
                        name="height"
                        value={wellnessRecordInfo.height}
                        onChange={handleWellnessChange}
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Height"
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Weight</div>
                    <div>
                      <input
                        name="weight"
                        value={wellnessRecordInfo.weight}
                        onChange={handleWellnessChange}
                        type="text"
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Weight"
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Temperature</div>
                    <div>
                      <input
                        type="text"
                        name="temperature"
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Temperature"
                        onChange={handleWellnessChange}
                        value={wellnessRecordInfo.temperature}
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Pulse Rate</div>
                    <div>
                      <input
                        type="text"
                        name="pulseRate"
                        value={wellnessRecordInfo.pulseRate}
                        onChange={handleWellnessChange}
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Pulse Rate"
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">
                      Respiratory Rate
                    </div>
                    <div>
                      <input
                        type="text"
                        name="respiratoryRate"
                        value={wellnessRecordInfo.respiratoryRate}
                        onChange={handleWellnessChange}
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Breath Rate"
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Blood Pressure</div>
                    <div>
                      <input
                        type="text"
                        name="bloodPressure"
                        value={wellnessRecordInfo.bloodPressure}
                        onChange={handleWellnessChange}
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Blood Pressure ..."
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">SPO2</div>
                    <div>
                      <input
                        type="text"
                        name="spo2"
                        value={wellnessRecordInfo.spo2}
                        onChange={handleWellnessChange}
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Breath Rate"
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Lungs</div>
                    <div>
                      <input
                        type="text"
                        name="lungs"
                        value={wellnessRecordInfo.lungs}
                        onChange={handleWellnessChange}
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Lungs "
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-5 justify-end">
                <TertiaryButton
                  buttonName="Reset"
                  width="w-fit"
                  onClick={onReset}
                />
                <PrimaryButton
                  buttonName="Submit"
                  width="w-fit"
                  onClick={onSubmittingWellness}
                  disabled={isAddingWellness}
                />
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddWellnessRecord;
