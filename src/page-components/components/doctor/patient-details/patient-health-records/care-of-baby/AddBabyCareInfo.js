import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Modal from "../../../../../common-components/Modal";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import NewBornCare from "./NewBornCare";
import GeneralExamination from "./GeneralExamination";
import useAddCareOfBaby from "./hooks/useAddCareOfBaby";

const AddBabyCareInfo = ({
  activeHealthTab = "",
  setActiveHealthTab = () => {},
  getAllPatientRecord = () => {},
  selectedRecord = {},
  setSelectedRecord = () => {},
  isEditable = true,
  setIsEditable = () => {},
}) => {
  const { t } = useTranslation();

  const [careOfBabyInfo, setCareOfBabyInfo] = useState(
    selectedRecord.babyCares === undefined
      ? {
          patientId: "string",
          firstExaminationDateTime: "2025-02-24T04:46:25.556Z",
          firstFeedAfterBirth: "string",
          firstBreastfeedTime: "2025-02-24T04:46:25.556Z",
          howFeed: "Good Suck",
          weakSuckReason: "string",
          dryBaby: true,
          keptWarm: true,
          dontBath: true,
          wrappedCloseToMother: true,
          exclusivelyBreastfed: true,
          cordCare: true,
          unusualFindings: "string",
          babyCares: [
            {
              day: "1st Visit",
              date: "2025-02-24T04:46:25.556Z",
              weightInKg: 0,
              temperatureInCelsius: 0,
              urineOutput: "string",
              stoolPattern: "string",
              eyesCondition: "string",
              skinCondition: "string",
              skinFoldCondition: [null],
              yellowEyes: true,
              yellowSkin: true,
              umbilicalCordBleed: true,
              cleanThreadUsed: true,
              feedingCondition: "Feeding Less",
              cryCondition: "Cry Weak",
              abdomenCondition: "DISTENDED_ABDOMEN",
              coldToTouch: true,
              chestIndrawn: true,
              pusOnUmbilicus: true,
              respiratoryRate: true,
              bcgVaccination: true,
              hepatitisBVaccination: true,
              opvVaccination: true,
              referredToHigherCentre: true,
              referralReason: "string",
            },
          ],
        }
      : selectedRecord
  );

  const handleBabyCare = (e, index) => {
    const { name, checked, value, type } = e.target || {};

    if (type === "checkbox") {
      setCareOfBabyInfo((prev) => ({ ...prev, [name]: checked }));
    } else if (type === "radio" && (value === "true" || value === "false")) {
      setCareOfBabyInfo((prev) => ({ ...prev, [name]: value === "true" }));
    } else if (index !== undefined) {
      setCareOfBabyInfo((prev) => {
        const updatedVisits = [...prev.babyCares];
        updatedVisits[index] = {
          ...updatedVisits[index],
          [name]: type === "number" ? parseFloat(value) : value,
        };
        return { ...prev, babyCares: updatedVisits };
      });
    } else {
      setCareOfBabyInfo((prev) => ({
        ...prev,
        [name]: type === "number" ? parseFloat(value) : value,
      }));
    }
  };

  const addVisitColumn = () => {
    setCareOfBabyInfo((prev) => ({
      ...prev,
      babyCares: [
        ...prev.babyCares,
        {
          day: "2nd Visit",
          date: "2025-02-24T04:46:25.556Z",
          weightInKg: 0,
          temperatureInCelsius: 0,
          urineOutput: "string",
          stoolPattern: "string",
          eyesCondition: "string",
          skinCondition: "string",
          skinFoldCondition: [null],
          yellowEyes: true,
          yellowSkin: true,
          umbilicalCordBleed: true,
          cleanThreadUsed: true,
          feedingCondition: "Feeding Less",
          cryCondition: "Cry Weak",
          abdomenCondition: "DISTENDED_ABDOMEN",
          coldToTouch: true,
          chestIndrawn: true,
          pusOnUmbilicus: true,
          respiratoryRate: true,
          bcgVaccination: true,
          hepatitisBVaccination: true,
          opvVaccination: true,
          referredToHigherCentre: true,
          referralReason: "string",
        },
      ],
    }));
  };

  // Delete Visit Column
  const deleteVisitColumn = (index) => {
    setCareOfBabyInfo((prev) => ({
      ...prev,
      babyCares: prev.babyCares.filter((_, i) => i !== index),
    }));
  };

  const onReset = () => {
    setCareOfBabyInfo(
      selectedRecord.babyCares === undefined
        ? {
            patientId: "string",
            firstExaminationDateTime: "2025-02-24T04:46:25.556Z",
            firstFeedAfterBirth: "string",
            firstBreastfeedTime: "2025-02-24T04:46:25.556Z",
            howFeed: "Good Suck",
            weakSuckReason: "string",
            dryBaby: true,
            keptWarm: true,
            dontBath: true,
            wrappedCloseToMother: true,
            exclusivelyBreastfed: true,
            cordCare: true,
            unusualFindings: "string",
            babyCares: [
              {
                day: "1st Visit",
                date: "2025-02-24T04:46:25.556Z",
                weightInKg: 0,
                temperatureInCelsius: 0,
                urineOutput: "string",
                stoolPattern: "string",
                eyesCondition: "string",
                skinCondition: "string",
                skinFoldCondition: [null],
                yellowEyes: true,
                yellowSkin: true,
                umbilicalCordBleed: true,
                cleanThreadUsed: true,
                feedingCondition: "Feeding Less",
                cryCondition: "Cry Weak",
                abdomenCondition: "DISTENDED_ABDOMEN",
                coldToTouch: true,
                chestIndrawn: true,
                pusOnUmbilicus: true,
                respiratoryRate: true,
                bcgVaccination: true,
                hepatitisBVaccination: true,
                opvVaccination: true,
                referredToHigherCentre: true,
                referralReason: "string",
              },
            ],
          }
        : selectedRecord
    );
  };

  const { isBabyCareLoading, onSubmitBabyCare, onUpdateBabyCare } =
    useAddCareOfBaby({
      careOfBabyInfo,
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
        showModal={activeHealthTab === "baby_care" ? true : false}
        onClose={handleClose}
        modalHeight="h-[97%]"
        modalWidth="w-[80%]"
      >
        <div className="py-4 px-6">
          <h1 className="text-primary text-base fle text-center  font-medium">
            {t("Care of Baby")}
          </h1>

          <div className="w-full">
            <NewBornCare
              careOfBabyInfo={careOfBabyInfo}
              handleBabyCare={handleBabyCare}
            />
            <GeneralExamination
              careOfBabyInfo={careOfBabyInfo}
              handleBabyCare={handleBabyCare}
              addVisitColumn={addVisitColumn}
              deleteVisitColumn={deleteVisitColumn}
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
                  ? () => onSubmitBabyCare()
                  : () => onUpdateBabyCare(selectedRecord?.id)
              }
              disabled={isBabyCareLoading}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddBabyCareInfo;
