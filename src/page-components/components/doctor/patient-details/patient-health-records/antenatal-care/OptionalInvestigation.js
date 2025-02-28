import React from "react";
import { useTranslation } from "react-i18next";

const OptionalInvestigation = ({
  antenatalCare = {},
  handleAntenatalCare = () => {},
}) => {
  const { t } = useTranslation();
  return (
    <div className="mt-4">
      <div className="grid grid-cols-2 w-full gap-x-5 gap-y-2">
        <div>
          <div className="mb-1">{t("Blood Group & Rh Typing")}</div>
          <input
            type="text"
            name="bloodGroupRhTyping"
            value={antenatalCare.bloodGroupRhTyping}
            onChange={handleAntenatalCare}
            placeholder={t("Blood Group & Rh Typing")}
            className="border w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
          />
        </div>

        <div>
          <div className="mb-1">{t("Date")}</div>
          <input
            type="date"
            name="bloodGroupRhTypingDate"
            value={antenatalCare.bloodGroupRhTypingDate}
            onChange={handleAntenatalCare}
            placeholder={t("Date")}
            className="border w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
          />
        </div>
      </div>
      <h1 className="text-base mt-2 mb-1 uppercase">
        {t("Optional Investigation")}
      </h1>
      <div className="grid grid-cols-2 w-full gap-x-5 gap-y-2">
        <div>
          <div className="mb-1">{t("Thyroid-Stimulating Hormone")}</div>
          <input
            type="text"
            name="thyroidStimulatingHormone"
            value={antenatalCare.thyroidStimulatingHormone}
            onChange={handleAntenatalCare}
            placeholder={t("Thyroid-Stimulating Hormone")}
            className="border w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
          />
        </div>

        <div className="w-full">
          <div className="mb-1">{t("Date")}</div>
          <input
            type="date"
            name="thyroidStimulatingHormoneDate"
            value={antenatalCare.thyroidStimulatingHormoneDate}
            onChange={handleAntenatalCare}
            placeholder={t("Date")}
            className="border w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
          />
        </div>
      </div>
    </div>
  );
};

export default OptionalInvestigation;
