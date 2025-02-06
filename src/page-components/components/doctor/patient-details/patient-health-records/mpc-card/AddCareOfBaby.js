import React, { useEffect, useState } from "react";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import Modal from "../../../../../common-components/Modal";
import GeneralExaminationTable from "../../../../../common-components/GeneralExaminationTable";
import useInitiateMcpCard from "../hooks/useInitiateMcpCard";

const AddCareOfBaby = ({
  setActiveHealthTab = () => {},
  activeHealthTab,
  handleCloseMcpCard = () => {},
  setMcpCardClicked = () => {},
  mcpRecord,
  setMcpRecord,
  selectedRecord,
  setSelectedRecord,
}) => {
  console.log(mcpRecord);
  const { mcpCardInitiate, isInitiatingMcp } = useInitiateMcpCard();
  const initialState = {
    newbornCare: {
      firstExaminationDateTime: "",
      firstFeedAfterBirth: "",
      firstBreastfeedTime: "",
      howFeed: "",
      weakSuckReason: "",
      dryBaby: null,
      keptWarm: null,
      dontBath: null,
      wrappedCloseToMother: null,
      exclusivelyBreastfed: null,
      cordCare: null,
      unusualFindings: "",
    },
    babyCares: [
      {
        generalExamination: {
          date: "",
          weightInGrams: null,
          temperatureInCelsius: null,
          urineOutput: null,
          stoolPattern: "",
          eyesCondition: "",
          skinCondition: "",
          skinfoldCondition: [],
          yellowEyes: null,
          yellowSkin: null,
          umbilicalCordBleed: null,
          cleanThreadUsed: null,
        },
        sepsisMarkers: {
          allLimbsLimp: null,
          feedingCondition: "",
          cryCondition: "",
          abdomenCondition: "",
          coldToTouch: null,
          chestIndrawing: null,
          pusOnUmbilicus: null,
          respiratoryRate: null,
          bcgVaccination: null,
          hepatitisBVaccination: null,
          opvVaccination: null,
          referredToHigherCentre: null,
          referralReason: "",
        },
      },
    ],
  };

  const [careOfBabyDetails, setCareOfBabyDetails] = useState(initialState);

  useEffect(() => {
    if (selectedRecord?.postNatalCare) {
      setCareOfBabyDetails(selectedRecord.careOfBaby);
    }
  }, [selectedRecord]);

  const isReadOnly = (field) => {
    return selectedRecord?.careOfBaby && !Array.isArray(field);
  };

  const handleNewbornCareChange = (field, value) => {
    setCareOfBabyDetails((prev) => ({
      ...prev,
      newbornCare: {
        ...prev.newbornCare,
        [field]:
          field === "firstExaminationDateTime"
            ? new Date(value).toISOString()
            : value,
      },
    }));
  };

  const handleBabyCares = (index, field, value) => {
    setCareOfBabyDetails(prev => {
      const existingBabyCareCount = selectedRecord?.careOfBaby?.babyCares?.length || 0;
      
      // If adding a new row
      if (field === 'new') {
        return {
          ...prev,
          babyCares: [...prev.babyCares, value]
        };
      }
      
      // For existing rows, only allow editing if it's a new record
      const updatedBabyCares = [...prev.babyCares];
      
      if (index >= existingBabyCareCount) {
        // Determine if the field belongs to generalExamination or sepsisMarkers
        const generalExaminationFields = [
          "date",
          "weightInGrams",
          "temperatureInCelsius",
          "urineOutput",
          "stoolPattern",
          "eyesCondition",
          "skinCondition",
          "skinfoldCondition",
          "yellowEyes",
          "yellowSkin",
          "umbilicalCordBleed",
          "cleanThreadUsed",
        ];
  
        if (generalExaminationFields.includes(field)) {
          updatedBabyCares[index] = {
            ...updatedBabyCares[index],
            generalExamination: {
              ...updatedBabyCares[index].generalExamination,
              [field]: value,
            },
          };
        } else {
          // If not in generalExamination, it must be in sepsisMarkers
          updatedBabyCares[index] = {
            ...updatedBabyCares[index],
            sepsisMarkers: {
              ...updatedBabyCares[index].sepsisMarkers,
              [field]: value,
            },
          };
        }
      }
      
      return {
        ...prev,
        babyCares: updatedBabyCares
      };
    });
  };

  const onReset = () => {
    setCareOfBabyDetails(initialState);
  };

  const handleSubmitClick = () => {
    setMcpRecord((prevState) => {
      const updatedRecord = {
        ...prevState,
        careOfBaby: { ...careOfBabyDetails },
      };
      mcpCardInitiate(updatedRecord);
      return updatedRecord;
    });
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);

    // Convert to YYYY-MM-DDTHH:mm:ss.sss format
    return date.toISOString().slice(0, -1); // Removes "Z" at the end
  };

  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "care_of_baby"}
        onClose={handleCloseMcpCard}
        modalHeight="h-3/4"
        modalWidth="w-[80%]"
      >
        <div className="py-4 px-6">
          <h1 className="text-[#2D2E33 text-base flex text-center font-lg">
            Care Of Baby
          </h1>
          <div className="flex flex-col gap-y-2">
            <div className="text-medium font-semibold py-2">
              New Born Care (To be filled one time)
            </div>

            {/* First Examination */}
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Date of first examination</div>
                <input
                  type="datetime-local"
                  value={formatDateForInput(
                    careOfBabyDetails.newbornCare.firstExaminationDateTime
                  )}
                  disabled={isReadOnly('newbornCare.firstExaminationDateTime')}
                  onChange={(e) =>
                    handleNewbornCareChange(
                      "firstExaminationDateTime",
                      e.target.value
                    )
                  }
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>

            {/* First Feed */}
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>First feed to baby after birth</div>
                <input
                  type="text"
                  value={careOfBabyDetails.newbornCare.firstFeedAfterBirth}
                  disabled={isReadOnly('newbornCare.firstFeedAfterBirth')}
                  onChange={(e) =>
                    handleNewbornCareChange(
                      "firstFeedAfterBirth",
                      e.target.value
                    )
                  }
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>

            {/* First Breastfeed Time */}
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Time of first breastfeed</div>
                
                <input
                  type="time"
                  value={careOfBabyDetails.newbornCare.firstBreastfeedTime}
                  disabled={isReadOnly('newbornCare.firstBreastfeedTime')}
                  onChange={(e) =>
                    handleNewbornCareChange(
                      "firstBreastfeedTime",
                      e.target.value
                    )
                  }
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>

            {/* How Feed */}
            <div className=" py-2 ">How the baby got fed</div>
            <div className="flex gap-x-4">
              {[
                { label: "Good Suck", value: "GOODSUCK" },
                { label: "Weak Suck", value: "WEAKSUCK" },
                { label: "Spoon Feed", value: "SPOONFEED" },
              ].map((option) => (
                <div className="flex gap-x-1" key={option}>
                  <input
                    type="radio"
                    name="howFeed"
                    value={option.value}
                    checked={
                      careOfBabyDetails.newbornCare.howFeed === option.value
                    }
                    disabled={isReadOnly('newbornCare.howFeed')}
                    onChange={(e) =>
                      handleNewbornCareChange("howFeed", e.target.value)
                    }
                  />
                  <label>{option.label}</label>
                </div>
              ))}
            </div>

            {/* Weak Suck Reason */}
            {careOfBabyDetails.newbornCare.howFeed === "WEAKSUCK" && (
              <div className="flex w-full gap-x-1 pt-2">
                <div className="flex flex-col w-[33%] gap-y-1">
                  <div>If Weak Suck, What’s the Reason</div>
                  <input
                    type="text"
                    value={careOfBabyDetails.newbornCare.weakSuckReason}
                    disabled={isReadOnly('newbornCare.weakSuckReason')}
                    onChange={(e) =>
                      handleNewbornCareChange("weakSuckReason", e.target.value)
                    }
                    className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                  />
                </div>
              </div>
            )}

            {/* Baby Care Questions */}
            {[
              { label: "Baby was dried?", key: "dryBaby" },
              { label: "Baby was kept warm?", key: "keptWarm" },
              { label: "Don’t bath?", key: "dontBath" },
              {
                label: "Wrapped close to mother?",
                key: "wrappedCloseToMother",
              },
              {
                label: "Was exclusively breastfed given?",
                key: "exclusivelyBreastfed",
              },
              { label: "Cord care clean or dried?", key: "cordCare" },
            ].map(({ label, key }) => (
              <div className="flex w-full py-2" key={key}>
                <div className="flex flex-col w-[33%]">
                  <div>{label}</div>
                  <div className="flex gap-x-2">
                    {["Yes", "No"].map((option, idx) => (
                      <div className="flex gap-x-1" key={idx}>
                        <input
                          type="radio"
                          name={key}
                          value={option}
                          disabled={isReadOnly(`newbornCare.${key}`)}
                          checked={
                            careOfBabyDetails.newbornCare[key] ===
                            (option === "Yes")
                          }
                          onChange={() =>
                            handleNewbornCareChange(key, option === "Yes")
                          }
                        />
                        <label>{option}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Unusual Findings */}
            <div className="text-medium font-semibold py-2">
              Unusual Findings
            </div>
            <div className="flex gap-x-5 text-center items-center">
              {["Curved limbs", "Cleft lip"].map((finding) => (
                <div className="flex gap-x-2" key={finding}>
                  <input
                    type="radio"
                    name="unusualFindings"
                    value={finding}
                    disabled={isReadOnly('newbornCare.unusualFindings')}
                    checked={
                      careOfBabyDetails.newbornCare.unusualFindings === finding
                    }

                    onChange={(e) =>
                      handleNewbornCareChange("unusualFindings", e.target.value)
                    }
                  />
                  <label>{finding}</label>
                </div>
              ))}
              <div className="flex gap-x-2 items-center">
                <input
                  type="radio"
                  name="unusualFindings"
                  value="Others"
                  checked={
                    careOfBabyDetails.newbornCare.unusualFindings &&
                    !["Curved limbs", "Cleft lip"].includes(
                      careOfBabyDetails.newbornCare.unusualFindings
                    )
                  }
                  disabled={isReadOnly('newbornCare.unusualFindings')}
                  onChange={() =>
                    handleNewbornCareChange("unusualFindings", "")
                  }
                />
                <span>Others:</span>
                <input
                  type="text"
                  value={
                    !["Curved limbs", "Cleft lip"].includes(
                      careOfBabyDetails.newbornCare.unusualFindings
                    )
                      ? careOfBabyDetails.newbornCare.unusualFindings
                      : ""
                  }
                  onChange={(e) =>
                    handleNewbornCareChange("unusualFindings", e.target.value)
                  }
                  disabled={isReadOnly('newbornCare.unusualFindings')}
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
          </div>
          <GeneralExaminationTable
            examinations={careOfBabyDetails.babyCares}
            handleExamChange={handleBabyCares}
            existingExamsCount={selectedRecord?.careOfBaby?.babyCares?.length || 0}
          />
          <div className="flex gap-5 justify-end py-5">
            <TertiaryButton
              buttonName="Reset"
              width="w-fit"
              onClick={onReset}
            />
            <PrimaryButton
              buttonName="Submit"
              width="w-fit"
              onClick={handleSubmitClick}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddCareOfBaby;
