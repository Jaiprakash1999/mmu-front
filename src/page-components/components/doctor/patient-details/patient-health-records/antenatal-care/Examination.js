import React from "react";
import { useTranslation } from "react-i18next";
import Tooltip from "../../../../../common-components/Tooltip";
import info from "../../../../../../images/info.svg";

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

      <div className="mt-3">
        <div className="mb-1 flex items-center gap-2 ">
          {t("GPLAD")}
          <Tooltip
            placement="right"
            maxWidth={500}
            content={
              <ul className="ps-2 list-disc">
                <li>
                  {t(
                    "G (Gravida) - Total number of pregnancies, including current."
                  )}
                </li>
                <li>
                  {t(
                    "P (Para) - Number of past deliveries after 20 weeks (live or stillborn)."
                  )}
                </li>
                <li>
                  {t(
                    "L (Live Births) - Number of children born alive and survived."
                  )}
                </li>
                <li>
                  {t(
                    "A (Abortions) - Number of pregnancies lost before 20 weeks (spontaneous or induced)."
                  )}
                </li>
                <li>
                  {t("D (Deaths) - Number of children who died after birth")}
                </li>
              </ul>
            }
          >
            <img src={info} alt="info" />
          </Tooltip>
        </div>
        <input
          type="text"
          name="gplad"
          value={antenatalCare.gplad}
          onChange={handleAntenatalCare}
          placeholder={t("GPLAD")}
          className="border w-1/3 bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
        />
      </div>
    </div>
  );
};

export default Examination;
