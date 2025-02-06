import React, { useEffect, useState } from "react";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import Modal from "../../../../../common-components/Modal";
import useAddWellnessRecord from "../hooks/useAddWellnessRecord";
import Select from "../../../../../common-components/Select";
import {
  GENDER,
  LUNGS_OPTION,
  OBSTETRIC_COMPLICATION,
  OBSTETRIC_COMPLICATION_PAST_HISTORY,
} from "../../../../../constants/Constant";
import { formatArray } from "../../../../../utils/formateArray";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import DynamicTable from "../../../../../common-components/DynamicTable";
import DynamicTable1 from "../../../../../common-components/DynamicTable1";
import ExaminationTable from "../../../../../common-components/ExaminationTable";
import AntenatalVisitsTable from "../../../../../common-components/AntenatalVisitsTable";
import AbdominalExaminationTable from "../../../../../common-components/AbdominalExaminationTable";
import EssentialInvestigationsTable from "../../../../../common-components/EssentialInvestigationsTable";
import PostpartumCareTable from "../../../../../common-components/PostPartumCareTable";

const AddPostNatalCare = ({
  setActiveHealthTab = () => {},
  activeHealthTab,
  mcpCardClicked,
  mcpRecord,
  setMcpRecord,
  selectedRecord,
  setSelectedRecord
}) => {
    console.log(mcpRecord)
  const initialState = {
    deliveryDate: "",
    deliveryPlace: "",
    deliveryType: null,
    pregnancyOutcome: null,
    postDeliveryStay: "",
    complications: "",
    babySex: null,
    babyWeightGrams: "",
    criedImmediatelyAfterBirth: null,
    initiatedBreastfeeding: null,
    vitaminKInjection: null,
    postpartumCares: [
      {
        date: "",
        pulseRate:"",
        pallor:"",
        anyComplaints:"",
        bloodPressure: "",
        temperature: "",
        breasts: "",
        nipples: "",
        uterusTenderness: "",
        bleedingPV: "",
        lochia: "",
        episiotomyTear: "",
        familyPlanningCounseling: "",
        otherComplications: "",
      },
    ],
  };
  const [postNatalCareDetails, setPostNatalCareDetails] =
    useState(initialState);

  const onReset = () => {
    setPostNatalCareDetails(initialState);
  };
  useEffect(() => {
    if (selectedRecord?.postNatalCare) {
      setPostNatalCareDetails(selectedRecord.postNatalCare);
    }
  }, [selectedRecord]);

  const isReadOnly = (field) => {
    return selectedRecord?.postNatalCare && !Array.isArray(field);
  };

  const handlePostPartumCare = (index, field, value) => {
    setPostNatalCareDetails(prev => {
      const existingPostpartumCareCount = selectedRecord?.postNatalCare?.postpartumCares?.length || 0;
      
      // If adding a new row
      if (field === 'new') {
        return {
          ...prev,
          postpartumCares: [...prev.postpartumCares, {
            date: "",
            bloodPressure: "",
            temperature: "",
            breasts: "",
            nipples: "",
            uterusTenderness: "",
            bleedingPV: "",
            lochia: "",
            episiotomyTear: "",
            familyPlanningCounseling: "",
            otherComplications: "",
          }]
        };
      }
      
      // For existing rows, only allow editing if it's a new record
      const updatedPostpartumCares = [...prev.postpartumCares];
      if (index >= existingPostpartumCareCount) {
        updatedPostpartumCares[index] = {
          ...updatedPostpartumCares[index],
          [field]: value
        };
      }
      
      return {
        ...prev,
        postpartumCares: updatedPostpartumCares
      };
    });
  };

  const handleGeneralDetailsChange = (field, value) => {
    setPostNatalCareDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNextClick = () => {
    setMcpRecord((prevState) => ({
        ...prevState,  
        postNatalCare: {...postNatalCareDetails}, 
      }));
      setActiveHealthTab("care_of_baby");
  }
  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "post_natal_care" ? true : false}
        onClose={() => setActiveHealthTab("")}
        modalHeight="h-3/4"
        modalWidth="w-[80%]"
        mcpCardClicked={mcpCardClicked}
      >
        <div className="py-4 px-6">
          <h1 className="text-[#2D2E33 text-base fle text-center font-lg">
            POST NATAL CARE
          </h1>
          <div className="flex flex-col gap-y-2">
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Date of Delivery</div>
                <input
                  type="date"
                  value={postNatalCareDetails.deliveryDate.split('T')[0]}
                  disabled={isReadOnly('deliveryDate')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("deliveryDate", e.target.value)
                  }
                  placeholder="Date of Delivery"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Place of Delivery</div>
                <input
                  type="text"
                  value={postNatalCareDetails.deliveryPlace}
                  disabled={isReadOnly('deliveryPlace')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("deliveryPlace", e.target.value)
                  }
                  placeholder="Place of Delivery"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="pt-4 pb-1 font-semibold">Type Of delivery</div>
            <div className="flex gap-x-4">
              <div className="flex gap-x-1">
                <input
                  type="radio"
                  value="NDOT"
                  disabled={isReadOnly('deliveryType')}
                  checked={postNatalCareDetails.deliveryType === "NDOT"}
                  onChange={(e) =>
                    handleGeneralDetailsChange("deliveryType", e.target.value)
                  }
                />
                <label>N.</label>
              </div>
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="ASSISTED"
                  checked={postNatalCareDetails.deliveryType === "ASSISTED"}
                  disabled={isReadOnly('deliveryType')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("deliveryType", e.target.value)
                  }
                />
                <label>Assisted</label>
              </div>
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="CS"
                  checked={postNatalCareDetails.deliveryType === "CS"}
                  disabled={isReadOnly('deliveryType')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("deliveryType", e.target.value)
                  }
                />
                <label>CS</label>
              </div>
            </div>
            <div className="pt-4 pb-1 font-semibold">Pregnancy Outcome</div>
            <div className="flex gap-x-4">
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="TERM"
                  checked={postNatalCareDetails.pregnancyOutcome === "TERM"}
                  disabled={isReadOnly('pregnancyOutcome')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("pregnancyOutcome", e.target.value)
                  }
                />
                <label>Term</label>
              </div>
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="PRETERM"
                  checked={postNatalCareDetails.pregnancyOutcome === "PRETERM"}
                  disabled={isReadOnly('pregnancyOutcome')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("pregnancyOutcome", e.target.value)
                  }
                />
                <label>Preterm</label>
              </div>
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="SPONTANEOUSABORTION"
                  checked={postNatalCareDetails.pregnancyOutcome === "SPONTANEOUSABORTION"}
                  disabled={isReadOnly('pregnancyOutcome')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("pregnancyOutcome", e.target.value)
                  }
                />
                <label>Spontaneous Abortion</label>
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>If at institution, period of stay post-delivery:</div>
                <input
                  type="text"
                  value={postNatalCareDetails.postDeliveryStay}
                  onChange={(e) =>
                    handleGeneralDetailsChange("postDeliveryStay", e.target.value)
                  }
                  disabled={isReadOnly('postDeliveryStay')}
                  placeholder="Period of Stay "
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Complications, if any (Specify):</div>
                <input
                  type="text"
                  value={postNatalCareDetails.complications}
                  onChange={(e) =>
                    handleGeneralDetailsChange("complications", e.target.value)
                  }
                  disabled={isReadOnly('complications')}
                  placeholder="Complications"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
            <div className="pt-4 pb-1 font-semibold">Sex of Baby</div>
            <div className="flex gap-x-4">
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="M"
                  checked={postNatalCareDetails.babySex === "M"}
                  onChange={(e) =>
                    handleGeneralDetailsChange("babySex", e.target.value)
                  }
                  disabled={isReadOnly('babySex')}
                />
                <label>Male</label>
              </div>
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="F"
                  checked={postNatalCareDetails.babySex === "F"}
                  onChange={(e) =>
                    handleGeneralDetailsChange("babySex", e.target.value)
                  }
                  disabled={isReadOnly('babySex')}
                />
                <label>Female</label>
              </div>
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Weight of Baby</div>
                <div className="flex">
                <input
                  type="number"
                  value={postNatalCareDetails.babyWeightGrams}
                  disabled={isReadOnly('babyWeightGrams')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("babyWeightGrams", Number(e.target.value))
                  }
                  placeholder="Baby Wight"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
                  <input
                    className="border w-10 border-l-0 rounded-l-none bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB]"
                    type="text"
                    value="gms"
                    readOnly
                  />
                </div>
              </div>
            </div>
            <div className="pt-4 pb-1 font-semibold">
              Cried immediately after birth
            </div>
            <div className="flex gap-x-4">
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="Y"
                  checked={postNatalCareDetails.criedImmediatelyAfterBirth === true}
                  disabled={isReadOnly('criedImmediatelyAfterBirth')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("criedImmediatelyAfterBirth",true)
                  }
                />
                <label>Yes</label>
              </div>
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="N"
                  checked={postNatalCareDetails.criedImmediatelyAfterBirth === false}
                  disabled={isReadOnly('criedImmediatelyAfterBirth')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("criedImmediatelyAfterBirth", false)
                  }
                />
                <label>No</label>
              </div>
            </div>
            <div className="pt-4 pb-1 font-semibold">
              Initiated exclusive breastfeeding within 1 hour of birth
            </div>
            <div className="flex gap-x-4">
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="Y"
                  checked={postNatalCareDetails.initiatedBreastfeeding === true}
                  disabled={isReadOnly('initiatedBreastfeeding')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("initiatedBreastfeeding", true)
                  }
                />
                <label>Yes</label>
              </div>
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="N"
                  checked={postNatalCareDetails.initiatedBreastfeeding === false}
                  disabled={isReadOnly('initiatedBreastfeeding')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("initiatedBreastfeeding", false)
                  }
                />
                <label>No</label>
              </div>
            </div>
            <div className="pt-4 pb-1 font-semibold">Injection Vitamin K</div>
            <div className="flex gap-x-4">
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="Y"
                  checked={postNatalCareDetails.vitaminKInjection === true}
                  disabled={isReadOnly('vitaminKInjection')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("vitaminKInjection", true)
                  }
                />
                <label>Yes</label>
              </div>
              <div className="flex gap-x-1">
              <input
                  type="radio"
                  value="N"
                  checked={postNatalCareDetails.vitaminKInjection === false}
                  disabled={isReadOnly('vitaminKInjection')}
                  onChange={(e) =>
                    handleGeneralDetailsChange("vitaminKInjection", false)
                  }
                />
                <label>No</label>
              </div>
            </div>
            <PostpartumCareTable
              examinations={postNatalCareDetails.postpartumCares}
              handleExamChange={handlePostPartumCare}
              existingExamsCount={selectedRecord?.postNatalCare?.postpartumCares?.length || 0}
            />
          </div>
          <div className="flex gap-5 justify-end py-5">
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

export default AddPostNatalCare;
