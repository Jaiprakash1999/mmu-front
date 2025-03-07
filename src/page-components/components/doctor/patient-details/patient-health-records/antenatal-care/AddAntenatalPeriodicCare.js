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
          apH: null,
          eclampsia: null,
          piH: null,
          anaemia: null,
          obstructedLabor: null,
          pPH: null,
          lSCS: null,
          congenitalAnomaly: null,
          otherComplications: null,
          tuberculosis: null,
          hypertension: null,
          heartDisease: null,
          diabetes: null,
          asthma: null,
          otherMedicalHistory: null,
          heart: null,
          lungs: null,
          breasts: null,
          bloodGroupRhTyping: null,
          bloodGroupRhTypingDate: null,
          thyroidStimulatingHormone: null,
          thyroidStimulatingHormoneDate: null,
          antenatalVisits: [
            {
              day: "1st Visit",
              date: null,
              complaints: null,
              pogWeeks: null,
              weightInKg: null,
              pulseRateInBpm: null,
              bloodPressure: null,
              pallor: null,
              oedema: null,
              jaundice: null,
              fundalHeight: null,
              liePresentation: null,
              fetalMovements: null,
              fetalHeartRatePerMin: null,
              pvIfDone: null,
              urinePregnancyTest: null,
              haemoglobin: null,
              urineAlbumin: null,
              urineSugar: null,
              hivScreening: null,
              vdrl: null,
              hbsAg: null,
              bloodSugar: null,
              ultraSonography: null,
            },
            {
              day: "Third Month",
              date: null,
              complaints: null,
              pogWeeks: null,
              weightInKg: null,
              pulseRateInBpm: null,
              bloodPressure: null,
              pallor: null,
              oedema: null,
              jaundice: null,
              fundalHeight: null,
              liePresentation: null,
              fetalMovements: null,
              fetalHeartRatePerMin: null,
              pvIfDone: null,
              urinePregnancyTest: null,
              haemoglobin: null,
              urineAlbumin: null,
              urineSugar: null,
              hivScreening: null,
              vdrl: null,
              hbsAg: null,
              bloodSugar: null,
              ultraSonography: null,
            },
            {
              day: "Six Month",
              date: null,
              complaints: null,
              pogWeeks: null,
              weightInKg: null,
              pulseRateInBpm: null,
              bloodPressure: null,
              pallor: null,
              oedema: null,
              jaundice: null,
              fundalHeight: null,
              liePresentation: null,
              fetalMovements: null,
              fetalHeartRatePerMin: null,
              pvIfDone: null,
              urinePregnancyTest: null,
              haemoglobin: null,
              urineAlbumin: null,
              urineSugar: null,
              hivScreening: null,
              vdrl: null,
              hbsAg: null,
              bloodSugar: null,
              ultraSonography: null,
            },
            {
              day: "Eight Month",
              date: null,
              complaints: null,
              pogWeeks: null,
              weightInKg: null,
              pulseRateInBpm: null,
              bloodPressure: null,
              pallor: null,
              oedema: null,
              jaundice: null,
              fundalHeight: null,
              liePresentation: null,
              fetalMovements: null,
              fetalHeartRatePerMin: null,
              pvIfDone: null,
              urinePregnancyTest: null,
              haemoglobin: null,
              urineAlbumin: null,
              urineSugar: null,
              hivScreening: null,
              vdrl: null,
              hbsAg: null,
              bloodSugar: null,
              ultraSonography: null,
            },
            {
              day: "Ninth Month",
              date: null,
              complaints: null,
              pogWeeks: null,
              weightInKg: null,
              pulseRateInBpm: null,
              bloodPressure: null,
              pallor: null,
              oedema: null,
              jaundice: null,
              fundalHeight: null,
              liePresentation: null,
              fetalMovements: null,
              fetalHeartRatePerMin: null,
              pvIfDone: null,
              urinePregnancyTest: null,
              haemoglobin: null,
              urineAlbumin: null,
              urineSugar: null,
              hivScreening: null,
              vdrl: null,
              hbsAg: null,
              bloodSugar: null,
              ultraSonography: null,
            },
          ],
        }
      : selectedRecord
  );

  const handleAntenatalCare = (e, index) => {
    const { name, checked, value, type } = e.target || {};
    if (type === "checkbox") {
      setAntenatalCare((prev) => ({ ...prev, [name]: checked }));
    } else if (index !== undefined) {
      setAntenatalCare((prev) => {
        const updatedVisits = [...prev.antenatalVisits];
        updatedVisits[index] = {
          ...updatedVisits[index],
          [name]: type === "number" ? parseFloat(value) : value,
        };
        return { ...prev, antenatalVisits: updatedVisits };
      });
    } else {
      setAntenatalCare((prev) => ({
        ...prev,
        [name]: type === "number" ? parseFloat(value) : value,
      }));
    }
  };

  const addVisitColumn = () => {
    setAntenatalCare((prev) => ({
      ...prev,
      antenatalVisits: [
        ...prev.antenatalVisits,
        {
          day: null,
          date: null,
          complaints: null,
          pogWeeks: null,
          weightInKg: null,
          pulseRateInBpm: null,
          bloodPressure: null,
          pallor: null,
          oedema: null,
          jaundice: null,
          fundalHeight: null,
          liePresentation: null,
          fetalMovements: null,
          fetalHeartRatePerMin: null,
          pvIfDone: null,
          urinePregnancyTest: null,
          haemoglobin: null,
          urineAlbumin: null,
          urineSugar: null,
          hivScreening: null,
          vdrl: null,
          hbsAg: null,
          bloodSugar: null,
          ultraSonography: null,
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
    setAntenatalCare(
      selectedRecord.antenatalVisits === undefined
        ? {
            apH: null,
            eclampsia: null,
            piH: null,
            anaemia: null,
            obstructedLabor: null,
            pPH: null,
            lSCS: null,
            congenitalAnomaly: null,
            otherComplications: null,
            tuberculosis: null,
            hypertension: null,
            heartDisease: null,
            diabetes: null,
            asthma: null,
            otherMedicalHistory: null,
            heart: null,
            lungs: null,
            breasts: null,
            bloodGroupRhTyping: null,
            bloodGroupRhTypingDate: null,
            thyroidStimulatingHormone: null,
            thyroidStimulatingHormoneDate: null,
            antenatalVisits: [
              {
                day: "1st Visit",
                date: null,
                complaints: null,
                pogWeeks: null,
                weightInKg: null,
                pulseRateInBpm: null,
                bloodPressure: null,
                pallor: null,
                oedema: null,
                jaundice: null,
                fundalHeight: null,
                liePresentation: null,
                fetalMovements: null,
                fetalHeartRatePerMin: null,
                pvIfDone: null,
                urinePregnancyTest: null,
                haemoglobin: null,
                urineAlbumin: null,
                urineSugar: null,
                hivScreening: null,
                vdrl: null,
                hbsAg: null,
                bloodSugar: null,
                ultraSonography: null,
              },
              {
                day: "Third Month",
                date: null,
                complaints: null,
                pogWeeks: null,
                weightInKg: null,
                pulseRateInBpm: null,
                bloodPressure: null,
                pallor: null,
                oedema: null,
                jaundice: null,
                fundalHeight: null,
                liePresentation: null,
                fetalMovements: null,
                fetalHeartRatePerMin: null,
                pvIfDone: null,
                urinePregnancyTest: null,
                haemoglobin: null,
                urineAlbumin: null,
                urineSugar: null,
                hivScreening: null,
                vdrl: null,
                hbsAg: null,
                bloodSugar: null,
                ultraSonography: null,
              },
              {
                day: "Six Month",
                date: null,
                complaints: null,
                pogWeeks: null,
                weightInKg: null,
                pulseRateInBpm: null,
                bloodPressure: null,
                pallor: null,
                oedema: null,
                jaundice: null,
                fundalHeight: null,
                liePresentation: null,
                fetalMovements: null,
                fetalHeartRatePerMin: null,
                pvIfDone: null,
                urinePregnancyTest: null,
                haemoglobin: null,
                urineAlbumin: null,
                urineSugar: null,
                hivScreening: null,
                vdrl: null,
                hbsAg: null,
                bloodSugar: null,
                ultraSonography: null,
              },
              {
                day: "Eight Month",
                date: null,
                complaints: null,
                pogWeeks: null,
                weightInKg: null,
                pulseRateInBpm: null,
                bloodPressure: null,
                pallor: null,
                oedema: null,
                jaundice: null,
                fundalHeight: null,
                liePresentation: null,
                fetalMovements: null,
                fetalHeartRatePerMin: null,
                pvIfDone: null,
                urinePregnancyTest: null,
                haemoglobin: null,
                urineAlbumin: null,
                urineSugar: null,
                hivScreening: null,
                vdrl: null,
                hbsAg: null,
                bloodSugar: null,
                ultraSonography: null,
              },
              {
                day: "Ninth Month",
                date: null,
                complaints: null,
                pogWeeks: null,
                weightInKg: null,
                pulseRateInBpm: null,
                bloodPressure: null,
                pallor: null,
                oedema: null,
                jaundice: null,
                fundalHeight: null,
                liePresentation: null,
                fetalMovements: null,
                fetalHeartRatePerMin: null,
                pvIfDone: null,
                urinePregnancyTest: null,
                haemoglobin: null,
                urineAlbumin: null,
                urineSugar: null,
                hivScreening: null,
                vdrl: null,
                hbsAg: null,
                bloodSugar: null,
                ultraSonography: null,
              },
            ],
          }
        : selectedRecord
    );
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
              buttonName={t("Save")}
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
