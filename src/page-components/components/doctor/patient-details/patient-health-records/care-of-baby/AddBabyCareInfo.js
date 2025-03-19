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
          firstExaminationDateTime: null,
          firstFeedAfterBirth: null,
          firstBreastfeedTime: null,
          howFeed: null,
          weakSuckReason: null,
          dryBaby: null,
          keptWarm: null,
          dontBath: null,
          wrappedCloseToMother: null,
          exclusivelyBreastfed: null,
          cordCare: null,
          unusualFindings: null,
          referredToHigherCentre: null,
          referralReason: null,
          babyCares: [
            {
              day: "0 day",
              date: null,
              weightInKg: null,
              temperatureInCelsius: null,
              urineOutput: null,
              stoolPattern: null,
              eyesCondition: null,
              skinCondition: null,
              skinFoldCondition: [],
              yellowEyes: null,
              yellowSkin: null,
              umbilicalCordBleed: null,
              cleanThreadUsed: null,
              feedingCondition: null,
              cryCondition: null,
              abdomenCondition: null,
              coldToTouch: null,
              chestIndrawn: null,
              pusOnUmbilicus: null,
              respiratoryRate: null,
              // bcgVaccination: null,
              // hepatitisBVaccination: null,
              // opvVaccination: null,
              // referredToHigherCentre: null,
              // referralReason: null,
            },
            {
              day: "3 Day",
              date: null,
              weightInKg: null,
              temperatureInCelsius: null,
              urineOutput: null,
              stoolPattern: null,
              eyesCondition: null,
              skinCondition: null,
              skinFoldCondition: [],
              yellowEyes: null,
              yellowSkin: null,
              umbilicalCordBleed: null,
              cleanThreadUsed: null,
              feedingCondition: null,
              cryCondition: null,
              abdomenCondition: null,
              coldToTouch: null,
              chestIndrawn: null,
              pusOnUmbilicus: null,
              respiratoryRate: null,
              // bcgVaccination: null,
              // hepatitisBVaccination: null,
              // opvVaccination: null,
              // referredToHigherCentre: null,
              // referralReason: null,
            },
            {
              day: "7 Day",
              date: null,
              weightInKg: null,
              temperatureInCelsius: null,
              urineOutput: null,
              stoolPattern: null,
              eyesCondition: null,
              skinCondition: null,
              skinFoldCondition: [],
              yellowEyes: null,
              yellowSkin: null,
              umbilicalCordBleed: null,
              cleanThreadUsed: null,
              feedingCondition: null,
              cryCondition: null,
              abdomenCondition: null,
              coldToTouch: null,
              chestIndrawn: null,
              pusOnUmbilicus: null,
              respiratoryRate: null,
              // bcgVaccination: null,
              // hepatitisBVaccination: null,
              // opvVaccination: null,
              // referredToHigherCentre: null,
              // referralReason: null,
            },
            {
              day: "14 Day",
              date: null,
              weightInKg: null,
              temperatureInCelsius: null,
              urineOutput: null,
              stoolPattern: null,
              eyesCondition: null,
              skinCondition: null,
              skinFoldCondition: [],
              yellowEyes: null,
              yellowSkin: null,
              umbilicalCordBleed: null,
              cleanThreadUsed: null,
              feedingCondition: null,
              cryCondition: null,
              abdomenCondition: null,
              coldToTouch: null,
              chestIndrawn: null,
              pusOnUmbilicus: null,
              respiratoryRate: null,
              // bcgVaccination: null,
              // hepatitisBVaccination: null,
              // opvVaccination: null,
              // referredToHigherCentre: null,
              // referralReason: null,
            },
            {
              day: "21 Day",
              date: null,
              weightInKg: null,
              temperatureInCelsius: null,
              urineOutput: null,
              stoolPattern: null,
              eyesCondition: null,
              skinCondition: null,
              skinFoldCondition: [],
              yellowEyes: null,
              yellowSkin: null,
              umbilicalCordBleed: null,
              cleanThreadUsed: null,
              feedingCondition: null,
              cryCondition: null,
              abdomenCondition: null,
              coldToTouch: null,
              chestIndrawn: null,
              pusOnUmbilicus: null,
              respiratoryRate: null,
              // bcgVaccination: null,
              // hepatitisBVaccination: null,
              // opvVaccination: null,
              // referredToHigherCentre: null,
              // referralReason: null,
            },
            {
              day: "28 Day",
              date: null,
              weightInKg: null,
              temperatureInCelsius: null,
              urineOutput: null,
              stoolPattern: null,
              eyesCondition: null,
              skinCondition: null,
              skinFoldCondition: [],
              yellowEyes: null,
              yellowSkin: null,
              umbilicalCordBleed: null,
              cleanThreadUsed: null,
              feedingCondition: null,
              cryCondition: null,
              abdomenCondition: null,
              coldToTouch: null,
              chestIndrawn: null,
              pusOnUmbilicus: null,
              respiratoryRate: null,
              // bcgVaccination: null,
              // hepatitisBVaccination: null,
              // opvVaccination: null,
              // referredToHigherCentre: null,
              // referralReason: null,
            },
            {
              day: "42 Day",
              date: null,
              weightInKg: null,
              temperatureInCelsius: null,
              urineOutput: null,
              stoolPattern: null,
              eyesCondition: null,
              skinCondition: null,
              skinFoldCondition: [],
              yellowEyes: null,
              yellowSkin: null,
              umbilicalCordBleed: null,
              cleanThreadUsed: null,
              feedingCondition: null,
              cryCondition: null,
              abdomenCondition: null,
              coldToTouch: null,
              chestIndrawn: null,
              pusOnUmbilicus: null,
              respiratoryRate: null,
              // bcgVaccination: null,
              // hepatitisBVaccination: null,
              // opvVaccination: null,
              // referredToHigherCentre: null,
              // referralReason: null,
            },
          ],
        }
      : selectedRecord
  );

  const handleBabyCare = (e, index) => {
    const { name, checked, value, type } = e.target || {};
    const parsedValue =
      value === "true"
        ? true
        : value === "false"
        ? false
        : type === "number"
        ? parseFloat(value)
        : value;

    setCareOfBabyInfo((prev) => {
      if (index !== undefined) {
        const updatedVisits = [...prev.babyCares];

        if (type === "checkbox") {
          // Handle multi-select checkbox inside an indexed object
          const currentValues = updatedVisits[index][name] || [];
          updatedVisits[index] = {
            ...updatedVisits[index],
            [name]: checked
              ? [...currentValues, value] // Add value if checked
              : currentValues.filter((item) => item !== value), // Remove if unchecked
          };
        } else {
          updatedVisits[index] = {
            ...updatedVisits[index],
            [name]: parsedValue,
          };
        }

        return { ...prev, babyCares: updatedVisits };
      }

      // Handle normal checkbox (outside indexed list)
      if (type === "checkbox") {
        return { ...prev, [name]: checked };
      }

      return { ...prev, [name]: parsedValue };
    });
  };

  const addVisitColumn = () => {
    setCareOfBabyInfo((prev) => ({
      ...prev,
      babyCares: [
        ...prev.babyCares,
        {
          day: null,
          date: null,
          weightInKg: null,
          temperatureInCelsius: null,
          urineOutput: null,
          stoolPattern: null,
          eyesCondition: null,
          skinCondition: null,
          skinFoldCondition: [null],
          yellowEyes: null,
          yellowSkin: null,
          umbilicalCordBleed: null,
          cleanThreadUsed: null,
          feedingCondition: null,
          cryCondition: null,
          abdomenCondition: null,
          coldToTouch: null,
          chestIndrawn: null,
          pusOnUmbilicus: null,
          respiratoryRate: null,
          bcgVaccination: null,
          hepatitisBVaccination: null,
          opvVaccination: null,
          referredToHigherCentre: null,
          referralReason: null,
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
            firstExaminationDateTime: null,
            firstFeedAfterBirth: null,
            firstBreastfeedTime: null,
            howFeed: null,
            weakSuckReason: null,
            dryBaby: null,
            keptWarm: null,
            dontBath: null,
            wrappedCloseToMother: null,
            exclusivelyBreastfed: null,
            cordCare: null,
            unusualFindings: null,
            babyCares: [
              {
                day: "0 day",
                date: null,
                weightInKg: null,
                temperatureInCelsius: null,
                urineOutput: null,
                stoolPattern: null,
                eyesCondition: null,
                skinCondition: null,
                skinFoldCondition: [],
                yellowEyes: null,
                yellowSkin: null,
                umbilicalCordBleed: null,
                cleanThreadUsed: null,
                feedingCondition: null,
                cryCondition: null,
                abdomenCondition: null,
                coldToTouch: null,
                chestIndrawn: null,
                pusOnUmbilicus: null,
                respiratoryRate: null,
                bcgVaccination: null,
                hepatitisBVaccination: null,
                opvVaccination: null,
                referredToHigherCentre: null,
                referralReason: null,
              },
              {
                day: "3 Day",
                date: null,
                weightInKg: null,
                temperatureInCelsius: null,
                urineOutput: null,
                stoolPattern: null,
                eyesCondition: null,
                skinCondition: null,
                skinFoldCondition: [],
                yellowEyes: null,
                yellowSkin: null,
                umbilicalCordBleed: null,
                cleanThreadUsed: null,
                feedingCondition: null,
                cryCondition: null,
                abdomenCondition: null,
                coldToTouch: null,
                chestIndrawn: null,
                pusOnUmbilicus: null,
                respiratoryRate: null,
                bcgVaccination: null,
                hepatitisBVaccination: null,
                opvVaccination: null,
                referredToHigherCentre: null,
                referralReason: null,
              },
              {
                day: "7 Day",
                date: null,
                weightInKg: null,
                temperatureInCelsius: null,
                urineOutput: null,
                stoolPattern: null,
                eyesCondition: null,
                skinCondition: null,
                skinFoldCondition: [],
                yellowEyes: null,
                yellowSkin: null,
                umbilicalCordBleed: null,
                cleanThreadUsed: null,
                feedingCondition: null,
                cryCondition: null,
                abdomenCondition: null,
                coldToTouch: null,
                chestIndrawn: null,
                pusOnUmbilicus: null,
                respiratoryRate: null,
                bcgVaccination: null,
                hepatitisBVaccination: null,
                opvVaccination: null,
                referredToHigherCentre: null,
                referralReason: null,
              },
              {
                day: "14 Day",
                date: null,
                weightInKg: null,
                temperatureInCelsius: null,
                urineOutput: null,
                stoolPattern: null,
                eyesCondition: null,
                skinCondition: null,
                skinFoldCondition: [],
                yellowEyes: null,
                yellowSkin: null,
                umbilicalCordBleed: null,
                cleanThreadUsed: null,
                feedingCondition: null,
                cryCondition: null,
                abdomenCondition: null,
                coldToTouch: null,
                chestIndrawn: null,
                pusOnUmbilicus: null,
                respiratoryRate: null,
                bcgVaccination: null,
                hepatitisBVaccination: null,
                opvVaccination: null,
                referredToHigherCentre: null,
                referralReason: null,
              },
              {
                day: "21 Day",
                date: null,
                weightInKg: null,
                temperatureInCelsius: null,
                urineOutput: null,
                stoolPattern: null,
                eyesCondition: null,
                skinCondition: null,
                skinFoldCondition: [],
                yellowEyes: null,
                yellowSkin: null,
                umbilicalCordBleed: null,
                cleanThreadUsed: null,
                feedingCondition: null,
                cryCondition: null,
                abdomenCondition: null,
                coldToTouch: null,
                chestIndrawn: null,
                pusOnUmbilicus: null,
                respiratoryRate: null,
                bcgVaccination: null,
                hepatitisBVaccination: null,
                opvVaccination: null,
                referredToHigherCentre: null,
                referralReason: null,
              },
              {
                day: "28 Day",
                date: null,
                weightInKg: null,
                temperatureInCelsius: null,
                urineOutput: null,
                stoolPattern: null,
                eyesCondition: null,
                skinCondition: null,
                skinFoldCondition: [],
                yellowEyes: null,
                yellowSkin: null,
                umbilicalCordBleed: null,
                cleanThreadUsed: null,
                feedingCondition: null,
                cryCondition: null,
                abdomenCondition: null,
                coldToTouch: null,
                chestIndrawn: null,
                pusOnUmbilicus: null,
                respiratoryRate: null,
                bcgVaccination: null,
                hepatitisBVaccination: null,
                opvVaccination: null,
                referredToHigherCentre: null,
                referralReason: null,
              },
              {
                day: "42 Day",
                date: null,
                weightInKg: null,
                temperatureInCelsius: null,
                urineOutput: null,
                stoolPattern: null,
                eyesCondition: null,
                skinCondition: null,
                skinFoldCondition: [],
                yellowEyes: null,
                yellowSkin: null,
                umbilicalCordBleed: null,
                cleanThreadUsed: null,
                feedingCondition: null,
                cryCondition: null,
                abdomenCondition: null,
                coldToTouch: null,
                chestIndrawn: null,
                pusOnUmbilicus: null,
                respiratoryRate: null,
                bcgVaccination: null,
                hepatitisBVaccination: null,
                opvVaccination: null,
                referredToHigherCentre: null,
                referralReason: null,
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
        modalWidth="w-[88%]"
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
