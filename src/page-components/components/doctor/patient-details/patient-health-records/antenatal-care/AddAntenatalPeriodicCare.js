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
          heart: "",
          lungs: "",
          breasts: "",
          bloodGroupRhTyping: "",
          bloodGroupRhTypingDate: "",
          thyroidStimulatingHormone: "",
          thyroidStimulatingHormoneDate: "",
          antenatalVisits: [
            {
              day: "1st Visit",
              date: "",
              complaints: "",
              pogWeeks: 0,
              weightInKg: 0,
              pulseRateInBpm: 0,
              bloodPressure: "",
              pallor: "",
              oedema: "",
              jaundice: "",
              fundalHeight: "",
              liePresentation: "",
              fetalMovements: null,
              fetalHeartRatePerMin: 0,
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
            {
              day: "3rd month Visit",
              date: "",
              complaints: "",
              pogWeeks: 0,
              weightInKg: 0,
              pulseRateInBpm: 0,
              bloodPressure: "",
              pallor: "",
              oedema: "",
              jaundice: "",
              fundalHeight: "",
              liePresentation: "",
              fetalMovements: null,
              fetalHeartRatePerMin: 0,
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
            {
              day: "6th month Visit",
              date: "",
              complaints: "",
              pogWeeks: 0,
              weightInKg: 0,
              pulseRateInBpm: 0,
              bloodPressure: "",
              pallor: "",
              oedema: "",
              jaundice: "",
              fundalHeight: "",
              liePresentation: "",
              fetalMovements: null,
              fetalHeartRatePerMin: 0,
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
        }
      : selectedRecord
  );

  const handleAntenatalCare = (e, index) => {
    const { name, checked, value, type } = e.target || {};

    if (type === "checkbox") {
      console.log(checked, "checked");
      setAntenatalCare((prev) => ({ ...prev, [name]: checked }));
    } else if (index !== undefined) {
      console.log(name, value, type, checked, "handlechange");
      setAntenatalCare((prev) => {
        const updatedVisits = [...prev.antenatalVisits];
        updatedVisits[index] = { ...updatedVisits[index], [name]: value };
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
          day: "",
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
          fetalMovements: null,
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

  console.log(antenatalCare, "antenatalCare");

  return (
    <div className="text-sm text-primary">
      <Modal
        showModal={activeHealthTab === "antenatal_periodic_care" ? true : false}
        onClose={handleClose}
        modalHeight="h-[97%]"
        modalWidth="w-[80%]"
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
