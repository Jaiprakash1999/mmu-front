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
import ExaminationTable from "../../../../../common-components/ExaminationTable";
import AntenatalVisitsTable from "../../../../../common-components/AntenatalVisitsTable";
import AbdominalExaminationTable from "../../../../../common-components/AbdominalExaminationTable";
import EssentialInvestigationsTable from "../../../../../common-components/EssentialInvestigationsTable";

const AddAntenatalCare = ({
  setActiveHealthTab = () => {},
  activeHealthTab,
  mcpCardClicked,
  mcpRecord,
  setMcpRecord,
  selectedRecord,
  setSelectedRecord,
}) => {
  console.log(mcpRecord);
  console.log(selectedRecord);
  // Initialize state with the structure you provided
  const [antenatalCareDetails, setAntenatalCareDetails] = useState({
    obstetricComplications: {
      apH: false,
      eclampsia: false,
      piH: false,
      anaemia: false,
      obstructedLabor: false,
      pPH: false,
      lSCS: false,
      congenitalAnomaly: false,
      otherComplications: false,
    },
    pastMedicalHistory: {
      tuberculosis: false,
      hypertension: false,
      heartDisease: false,
      diabetes: false,
      asthma: false,
      otherPastHistory: false,
    },
    examination: {
      heart: "",
      lungs: "",
      breasts: "",
    },
    antenatalVisits: [
      {
        date: "",
        complaints: "",
        pogWeeks: "",
        weightInKg: "",
        pulseRateInBpm: "",
        bloodPressure: "",
        pallor: "",
        oedema: "",
        jaundice: "",
      },
    ],
    abdominalExaminations: [
      {
        date: "",
        fundalHeight: "",
        liePresentation: "",
        fetalMovements: "",
        fetalHeartRatePerMin: "",
        pvIfDone: "",
      },
    ],
    essentialInvestigations: [
      {
        date: "",
        urinePregnancyTest: "",
        haemoglobin: "",
        urineAlbumin: "",
        urineSugar: "",
        hivScreening: "",
        vdrl: "",
        hbsAg: "",
        bloodSugar: "",
        ultraSonography: "",
      },
    ],
    bloodGroupRhTyping: "",
    bloodGroupRhTypingDate: "",
    thyroidStimulatingHormone: "",
    thyroidStimulatingHormoneDate: "",
    bloodSugar: "",
    bloodSugarDate: "",
  });

  useEffect(() => {
    if (selectedRecord?.antenatalCare) {
      setAntenatalCareDetails(selectedRecord.antenatalCare);
    }
  }, [selectedRecord]);

  const isReadOnly = (field) => {
    return selectedRecord?.antenatalCare && !Array.isArray(field);
  };

  // Handle obstetric complications checkbox changes
  const handleObstetricComplicationChange = (complication) => {
    if (isReadOnly("obstetricComplications")) return;
    setAntenatalCareDetails((prev) => ({
      ...prev,
      obstetricComplications: {
        ...prev.obstetricComplications,
        [complication]: !prev.obstetricComplications[complication],
      },
    }));
  };

  // Handle past medical history checkbox changes
  const handlePastMedicalHistoryChange = (condition) => {
    setAntenatalCareDetails((prev) => ({
      ...prev,
      pastMedicalHistory: {
        ...prev.pastMedicalHistory,
        [condition]: !prev.pastMedicalHistory[condition],
      },
    }));
  };

  // Handle examination changes
  const handleExaminationChange = (field, value) => {
    setAntenatalCareDetails((prev) => ({
      ...prev,
      examination: {
        ...prev.examination,
        [field]: value,
      },
    }));
  };

  // Handle antenatal visits changes
  const handleAntenatalVisitChange = (index, field, value) => {
    setAntenatalCareDetails((prev) => {
      const existingVisitsCount =
        selectedRecord?.antenatalCare?.antenatalVisits?.length || 0;

      // If adding a new row
      if (field === "new") {
        return {
          ...prev,
          antenatalVisits: [...prev.antenatalVisits, value],
        };
      }

      // For existing rows, only allow editing if it's a new record
      const updatedVisits = [...prev.antenatalVisits];
      if (index >= existingVisitsCount) {
        updatedVisits[index] = {
          ...updatedVisits[index],
          [field]: value,
        };
      }

      return {
        ...prev,
        antenatalVisits: updatedVisits,
      };
    });
  };

  const handleAbdominalExamChange = (index, field, value) => {
    setAntenatalCareDetails((prev) => {
      const existingExamsCount =
        selectedRecord?.antenatalCare?.abdominalExaminations?.length || 0;

      // If adding a new row
      if (field === "new") {
        return {
          ...prev,
          abdominalExaminations: [...prev.abdominalExaminations, value],
        };
      }

      // For existing rows, only allow editing if it's a new record
      const updatedExaminations = [...prev.abdominalExaminations];
      if (index >= existingExamsCount) {
        updatedExaminations[index] = {
          ...updatedExaminations[index],
          [field]: value,
        };
      }

      return {
        ...prev,
        abdominalExaminations: updatedExaminations,
      };
    });
  };

  // Handle essential investigations changes
  const handleEssentialInvestigationChange = (updatedInvestigations) => {
    setAntenatalCareDetails((prev) => ({
      ...prev,
      essentialInvestigations: updatedInvestigations,
    }));
  };

  // Handle blood group and thyroid hormone changes
  const handleGeneralDetailsChange = (field, value) => {
    setAntenatalCareDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const onReset = () => {
    setAntenatalCareDetails({
      obstetricComplications: {
        apH: false,
        eclampsia: false,
        piH: false,
        anaemia: false,
        obstructedLabor: false,
        pPH: false,
        lSCS: false,
        congenitalAnomaly: false,
        otherComplications: false,
      },
      pastMedicalHistory: {
        tuberculosis: false,
        hypertension: false,
        heartDisease: false,
        diabetes: false,
        asthma: false,
        otherPastHistory: false,
      },
      examination: {
        heart: "",
        lungs: "",
        breasts: "",
      },
      antenatalVisits: [
        {
          date: "",
          complaints: "",
          pogWeeks: "",
          weightInKg: "",
          pulseRateInBpm: "",
          bloodPressure: "",
          pallor: "",
          oedema: "",
          jaundice: "",
        },
      ],
      abdominalExaminations: [
        {
          date: "",
          fundalHeight: "",
          liePresentation: "",
          fetalMovements: "",
          fetalHeartRatePerMin: "",
          pvIfDone: "",
        },
      ],
      essentialInvestigations: [
        {
          date: "",
          urinePregnancyTest: "",
          haemoglobin: "",
          urineAlbumin: "",
          urineSugar: "",
          hivScreening: "",
          vdrl: "",
          hbsAg: "",
          bloodSugar: "",
          ultraSonography: "",
        },
      ],
      bloodGroupRhTyping: "",
      bloodGroupRhTypingDate: "",
      thyroidStimulatingHormone: "",
      thyroidStimulatingHormoneDate: "",
      bloodSugar: "",
      bloodSugarDate: "",
    });
  };

  const handleNext = () => {
    console.log("Antenatal Care Details:", antenatalCareDetails);
    setMcpRecord((prevState) => ({
      ...prevState,
      antenatalCare: { ...antenatalCareDetails },
    }));

    setActiveHealthTab("post_natal_care");
  };

  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "antenatal_care" ? true : false}
        onClose={() => setActiveHealthTab("")}
        modalHeight="h-3/4"
        modalWidth="w-[80%]"
        // mcpCardClicked={mcpCardClicked}
      >
        <div className="py-4 px-6">
          <h1 className="text-[#2D2E33] text-base text-center font-lg">
            Antenatal Care (Periodic Care)
          </h1>

          {/* Obstetric Complications */}
          <div className="flex flex-col gap-y-2">
            <div className="pt-2 font-semibold text-medium">
              OBSTETRIC COMPLICATION IN PREVIOUS PREGNANCY
            </div>
            <div className="flex flex-col">
              <div>(Please tick (✔) the relevant history)</div>
              <div className="flex w-[60%] gap-x-3 pt-1">
                {Object.keys(antenatalCareDetails.obstetricComplications).map(
                  (comp) => (
                    <div key={comp} className="flex gap-x-1">
                      <input
                        type="checkbox"
                        checked={
                          antenatalCareDetails.obstetricComplications[comp]
                        }
                        onChange={() => handleObstetricComplicationChange(comp)}
                        disabled={isReadOnly("obstetricComplications")}
                      />
                      <label>{comp}</label>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Past Medical History */}
            <div className="pt-2 font-semibold text-medium">PAST HISTORY</div>
            <div className="flex flex-col">
              <div>(Please tick (✔) the relevant history)</div>
              <div className="flex w-[60%] gap-x-3 pt-1">
                {Object.keys(antenatalCareDetails.pastMedicalHistory).map(
                  (condition) => (
                    <div key={condition} className="flex gap-x-1">
                      <input
                        type="checkbox"
                        checked={
                          antenatalCareDetails.pastMedicalHistory[condition]
                        }
                        onChange={() =>
                          handlePastMedicalHistoryChange(condition)
                        }
                        disabled={isReadOnly("pastMedicalHistory")}
                      />
                      <label>{condition}</label>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Examination Table */}
            <ExaminationTable
              examination={antenatalCareDetails.examination}
              handleExaminationChange={handleExaminationChange}
              isReadOnly={!!selectedRecord?.antenatalCare}
            />

            {/* Antenatal Visits Table */}
            <AntenatalVisitsTable
              visits={antenatalCareDetails.antenatalVisits}
              handleVisitChange={handleAntenatalVisitChange}
              existingExamsCount={
                selectedRecord?.antenatalCare?.antenatalVisits?.length || 0
              }
            />

            {/* Abdominal Examination Table */}
            <AbdominalExaminationTable
              examinations={antenatalCareDetails.abdominalExaminations}
              handleExamChange={handleAbdominalExamChange}
              existingExamsCount={
                selectedRecord?.antenatalCare?.abdominalExaminations?.length ||
                0
              }
            />

            {/* Essential Investigations Table */}
            <EssentialInvestigationsTable
              investigations={antenatalCareDetails.essentialInvestigations}
              handleInvestigationChange={handleEssentialInvestigationChange}
              existingInvestigationsCount={
                selectedRecord?.antenatalCare?.essentialInvestigations
                  ?.length || 0
              }
            />

            {/* Optional Investigations */}
            <div className="flex">
              <div className="flex flex-col">
                <div>Date</div>
                <input
                  type="date"
                  value={
                    antenatalCareDetails.bloodGroupRhTypingDate.split("T")[0]
                  }
                  disabled={isReadOnly("bloodGroupRhTypingDate")}
                  onChange={(e) =>
                    handleGeneralDetailsChange(
                      "bloodGroupRhTypingDate",
                      e.target.value
                    )
                  }
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col px-10">
                <div>Blood Group & Rh Typing</div>
                <input
                  type="text"
                  value={antenatalCareDetails.bloodGroupRhTyping}
                  disabled={isReadOnly("bloodGroupRhTyping")}
                  onChange={(e) =>
                    handleGeneralDetailsChange(
                      "bloodGroupRhTyping",
                      e.target.value
                    )
                  }
                  placeholder="Blood Group & Rh Typing"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>

            {/* Additional Investigation Fields */}
            <div className="text-normal font-bold pt-4 pb-2">
              Optional Investigation
            </div>
            <div className="flex w-full gap-x-1 pt-2">
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Date</div>
                <input
                  type="date"
                  value={
                    antenatalCareDetails.thyroidStimulatingHormoneDate.split(
                      "T"
                    )[0]
                  }
                  disabled={isReadOnly("thyroidStimulatingHormoneDate")}
                  onChange={(e) =>
                    handleGeneralDetailsChange(
                      "thyroidStimulatingHormoneDate",
                      e.target.value
                    )
                  }
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Thyroid-Stimulating Hormone</div>
                <input
                  type="text"
                  value={antenatalCareDetails.thyroidStimulatingHormone}
                  disabled={isReadOnly("thyroidStimulatingHormone")}
                  onChange={(e) =>
                    handleGeneralDetailsChange(
                      "thyroidStimulatingHormone",
                      e.target.value
                    )
                  }
                  placeholder="TSH Value"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
              <div className="flex flex-col w-[33%] gap-y-1">
                <div>Blood Sugar</div>
                <input
                  type="text"
                  value={antenatalCareDetails.bloodSugar}
                  disabled={isReadOnly("bloodSugar")}
                  onChange={(e) =>
                    handleGeneralDetailsChange("bloodSugar", e.target.value)
                  }
                  placeholder="Blood Sugar"
                  className="border rounded w-[90%] bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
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
                onClick={handleNext}
              />
            ) : (
              <PrimaryButton
                buttonName="Submit"
                width="w-fit"
                onClick={() => console.log(antenatalCareDetails)}
              />
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddAntenatalCare;
