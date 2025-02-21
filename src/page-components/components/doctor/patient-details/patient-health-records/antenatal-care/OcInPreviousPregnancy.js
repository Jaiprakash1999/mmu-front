import React from "react";
import { useTranslation } from "react-i18next";

const OcInPreviousPregnancy = ({
  antenatalCare = {},
  handleAntenatalCare = () => {},
}) => {
  const { t } = useTranslation();
  return (
    <div className="mb-2">
      <h1 className="text-base mt-2 mb-1">
        {t("OBSTETRIC COMPLICATION IN PREVIOUS PREGNANCY")}
      </h1>

      <div className="mb-1">{t("Please tick (✔) the relevant history")}</div>
      <div className="grid grid-cols-3">
        <label className="flex items-center gap-2">
          <input
            name="apH"
            type="checkbox"
            checked={antenatalCare.apH}
            onChange={handleAntenatalCare}
          />
          {t("APH")}
        </label>
        <label className="flex items-center mt-1 gap-2">
          <input
            name="eclampsia"
            type="checkbox"
            checked={antenatalCare.eclampsia}
            onChange={handleAntenatalCare}
          />
          {t("Eclampsia")}
        </label>
        <label className="flex items-center mt-1 gap-2">
          <input
            type="checkbox"
            checked={antenatalCare.piH}
            name="piH"
            onChange={(e) => handleAntenatalCare(e, "fourteenWeeks")}
          />
          {t("PIH")}
        </label>
        <label className="flex items-center mt-1 gap-2">
          <input
            type="checkbox"
            name="anaemia"
            checked={antenatalCare.anaemia}
            onChange={handleAntenatalCare}
          />
          {t("Anaemia")}
        </label>
        <label className="flex items-center mt-1 gap-2">
          <input
            type="checkbox"
            name="obstructedLabor"
            checked={antenatalCare.obstructedLabor}
            onChange={handleAntenatalCare}
          />
          {t("Obstructed Labor")}
        </label>
        <label className="flex items-center mt-1 gap-2">
          <input
            type="checkbox"
            name="pPH"
            checked={antenatalCare.pPH}
            onChange={handleAntenatalCare}
          />
          {t("PPH")}
        </label>
        <label className="flex items-center mt-1 gap-2">
          <input
            type="checkbox"
            name="lSCS"
            checked={antenatalCare.lSCS}
            onChange={handleAntenatalCare}
          />
          {t("LSCS")}
        </label>
        <label className="flex items-center mt-1 gap-2">
          <input
            type="checkbox"
            name="congenitalAnomaly"
            checked={antenatalCare.congenitalAnomaly}
            onChange={handleAntenatalCare}
          />
          {t("Congential anomaly in baby")}
        </label>
        <label className="flex items-center mt-1 gap-2">
          <input
            type="checkbox"
            name="otherComplications"
            checked={antenatalCare.otherComplications}
            onChange={handleAntenatalCare}
          />
          {t("Others")}
        </label>
      </div>
    </div>
  );
};

export default OcInPreviousPregnancy;
