import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import useAddAntenatalCare from "./hooks/useAddAntenatalCare";
import Modal from "../../../../../common-components/Modal";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import OcInPreviousPregnancy from "./OcInPreviousPregnancy";
import PastMedicalHistory from "./PastMedicalHistory";
import OptionalInvestigation from "./OptionalInvestigation";
import Examination from "./Examination";
import AntenatalVisits from "./AntenatalVisits";

const AddAntenatalPeriodicCare = ({
  activeHealthTab = "",
  setActiveHealthTab = () => {},
  getAllPatientRecord = () => {},
  selectedRecord = {},
  setSelectedRecord = () => {},
  isEditable = true,
  setIsEditable = () => {},
}) => {
  const { t } = useTranslation();

  const [antenatalCare, setAntenatalCare] = useState(
    selectedRecord.antenatalVisits === undefined
      ? {
          apH: false,
          eclampsia: false,
          piH: false,
          anaemia: false,
          obstructedLabor: false,
          pPH: false,
          lSCS: false,
          congenitalAnomaly: false,
          otherComplications: false,
          tuberculosis: false,
          hypertension: false,
          heartDisease: false,
          diabetes: false,
          asthma: false,
          otherMedicalHistory: false,
          heart: "Normal",
          lungs: "Clear",
          breasts: "No lumps detected",
          bloodGroupRhTyping: "O+",
          bloodGroupRhTypingDate: "2024-02-19",
          thyroidStimulatingHormone: "3.5 mIU/L",
          thyroidStimulatingHormoneDate: "2024-02-19",
          antenatalVisits: [
            {
              day: "1st Visit",
              date: "2025-02-19",
              complaints: "Headache and nausea",
              pogWeeks: 20,
              weightInKg: 60.5,
              pulseRateInBpm: 80,
              bloodPressure: "120/80",
              pallor: "Normal",
              oedema: "Mild",
              jaundice: "No jaundice",
              fundalHeight: "36 cm",
              liePresentation: "Cephalic",
              fetalMovements: "NORMAL",
              fetalHeartRatePerMin: 140,
              pvIfDone: "Not done",
              urinePregnancyTest: "Negative",
              haemoglobin: "13.5 g/dL",
              urineAlbumin: "Negative",
              urineSugar: "Negative",
              hivScreening: "Negative",
              vdrl: "Non-reactive",
              hbsAg: "Negative",
              bloodSugar: "90 mg/dL",
              ultraSonography: "Normal",
            },
          ],
        }
      : selectedRecord
  );

  const handleAntenatalCare = (e, index, field) => {
    const { name, checked, value, type } = e.target || {};

    if (type === "checkbox") {
      console.log(checked, "checked");
      setAntenatalCare((prev) => ({ ...prev, [name]: checked }));
    } else if (index !== undefined && field !== undefined) {
      setAntenatalCare((prev) => {
        const updatedVisits = [...prev.antenatalVisits];
        updatedVisits[index] = { ...updatedVisits[index], [field]: value };
        return { ...prev, antenatalVisits: updatedVisits };
      });
    } else {
      setAntenatalCare((prev) => ({ ...prev, [name]: value }));
    }
  };

  const addVisitColumn = () => {
    setAntenatalCare((prev) => ({
      ...prev,
      antenatalVisits: [
        ...prev.antenatalVisits,
        {
          visitDay: `${prev.antenatalVisits.length + 1}th Visit`,
          date: "",
          complaints: "",
          pogWeeks: "",
          weightInKg: "",
          pulseRateInBpm: "",
          bloodPressure: "",
          pallor: "",
          oedema: "",
          jaundice: "",
          fundalHeight: "",
          liePresentation: "",
          fetalMovements: "",
          fetalHeartRatePerMin: "",
          pvIfDone: "",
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
    }));
  };

  // Delete Visit Column
  const deleteVisitColumn = (index) => {
    setAntenatalCare((prev) => ({
      ...prev,
      antenatalVisits: prev.antenatalVisits.filter((_, i) => i !== index),
    }));
  };

  const onReset = () => {
    setAntenatalCare(selectedRecord);
  };

  const { isAntenatalLoading, onSubmitAntenatal, onUpdateAntenatal } =
    useAddAntenatalCare({
      antenatalCare,
      getAllPatientRecord,
      setActiveHealthTab,
    });

  const handleClose = () => {
    setActiveHealthTab("");
    setSelectedRecord({});
    setIsEditable(true);
  };

  console.log(antenatalCare, "vaccine");

  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "antenatal_periodic_care" ? true : false}
        onClose={handleClose}
        modalHeight="h-[97%]"
        modalWidth="w-1/2"
      >
        <div className="py-4 px-6">
          <h1 className="text-primary text-base fle text-center  font-medium">
            {t("Antenatal Care (Periodic Care)")}
          </h1>

          <div className="w-full">
            <OcInPreviousPregnancy
              antenatalCare={antenatalCare}
              handleAntenatalCare={handleAntenatalCare}
            />
            <PastMedicalHistory
              antenatalCare={antenatalCare}
              handleAntenatalCare={handleAntenatalCare}
            />
            <Examination
              antenatalCare={antenatalCare}
              handleAntenatalCare={handleAntenatalCare}
            />
            <AntenatalVisits
              antenatalCare={antenatalCare}
              handleAntenatalCare={handleAntenatalCare}
              addVisitColumn={addVisitColumn}
              deleteVisitColumn={deleteVisitColumn}
            />
            <OptionalInvestigation
              antenatalCare={antenatalCare}
              handleAntenatalCare={handleAntenatalCare}
            />
          </div>
          <div className="flex gap-5 mt-5 justify-end">
            <TertiaryButton
              buttonName={t("Reset")}
              width="w-fit"
              onClick={onReset}
            />
            <PrimaryButton
              buttonName={t("Submit")}
              width="w-fit"
              onClick={
                isEditable
                  ? () => onSubmitAntenatal()
                  : () => onUpdateAntenatal(selectedRecord?.id)
              }
              disabled={isAntenatalLoading}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddAntenatalPeriodicCare;
