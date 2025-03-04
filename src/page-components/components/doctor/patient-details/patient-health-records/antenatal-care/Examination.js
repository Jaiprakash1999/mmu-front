import React from "react";
import { useTranslation } from "react-i18next";

const Examination = ({
  antenatalCare = {},
  handleAntenatalCare = () => {},
}) => {
  const { t } = useTranslation();
  return (
    <div className="w-full">
      <h1 className="text-base uppercase mt-2 mb-1">{t("Examination")}</h1>
      <div className="grid grid-cols-3 border">
        <div className=" border-r">
          <div className="border-b py-2.5 text-center">{t("Heart")}</div>
          <div className="w-full">
            <input
              name="heart"
              onChange={handleAntenatalCare}
              value={antenatalCare.heart}
              type="text"
              placeholder={t("Type")}
              className="w-full p-2.5 focus:border outline-none border-[#D1D5DB] disabled:bg-[#F9FAFB] focus:bg-[#ffff]"
            />
          </div>
        </div>
        <div className=" border-r">
          <div className="border-b py-2.5 text-center">{t("Lungs")}</div>
          <div>
            <input
              name="lungs"
              onChange={handleAntenatalCare}
              value={antenatalCare.lungs}
              type="text"
              placeholder={t("Type")}
              className="w-full p-2.5 focus:border outline-none border-[#D1D5DB] disabled:bg-[#F9FAFB] focus:bg-[#ffff]"
            />
          </div>
        </div>
        <div className="">
          <div className="border-b text-center">
            <div> {t("Breasts")}</div>
            <div>({t("check for inverted nipple")})</div>
          </div>
          <div>
            <input
              name="breasts"
              onChange={handleAntenatalCare}
              value={antenatalCare.breasts}
              type="text"
              placeholder={t("Type")}
              className="w-full p-2.5 focus:border outline-none border-[#D1D5DB] disabled:bg-[#F9FAFB] focus:bg-[#ffff]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Examination;
