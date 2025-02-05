import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import React from "react";
import Select from "../../common-components/Select";
import useGetStateDistTehsil from "./hooks/useGetStateDistTehsil";
import { formatArray } from "../../utils/formateArray";
import { useTranslation } from "react-i18next";

const Filter = ({ handleFilterChange = () => {}, selectedFilter = {} }) => {
  const { t } = useTranslation();
  const { state, district, tehsil, mondal } = useGetStateDistTehsil();

  return (
    <div className="flex justify-between">
      <div className="grid grid-cols-6 gap-x-5 w-full ">
        <div>
          <div className="mb-1">{t("State")}</div>
          <div>
            <Select
              name="state"
              options={formatArray(state)}
              upIcon={faAngleUp}
              downIcon={faAngleDown}
              openTopPosition="top-1.5"
              closeTopPosition="top-1.5"
              placeholder="State..."
              onChange={handleFilterChange}
            />
          </div>
        </div>
        <div>
          <div className="mb-1">{t("District")}</div>
          <div>
            <Select
              name="district"
              options={formatArray(district)}
              upIcon={faAngleUp}
              downIcon={faAngleDown}
              openTopPosition="top-1.5"
              closeTopPosition="top-1.5"
              placeholder="State..."
              onChange={handleFilterChange}
            />
          </div>
        </div>
        <div>
          <div className="mb-1">{t("Tehsil")}</div>
          <div>
            <Select
              name="tehshil"
              options={formatArray(tehsil)}
              upIcon={faAngleUp}
              downIcon={faAngleDown}
              onChange={handleFilterChange}
              openTopPosition="top-1.5"
              closeTopPosition="top-1.5"
              placeholder="Tehsil..."
            />
          </div>
        </div>
        <div>
          <div className="mb-1">{t("Mondal")}</div>
          <div>
            <Select
              name="mondal"
              options={formatArray(mondal)}
              upIcon={faAngleUp}
              downIcon={faAngleDown}
              onChange={handleFilterChange}
              openTopPosition="top-1.5"
              closeTopPosition="top-1.5"
              placeholder="Mondal..."
            />
          </div>
        </div>
        <div>
          <div className="mb-1">{t("Start Date")}</div>
          <div>
            <input
              name="startDate"
              type="date"
              upIcon={faAngleUp}
              downIcon={faAngleDown}
              onChange={handleFilterChange}
              openTopPosition="top-1.5"
              closeTopPosition="top-1.5"
              placeholder="Start Date"
              value={selectedFilter.startDate}
              className="border w-full focus:border-[#2D2E33] border-[#D1D5DB] text-sm text-gray-800 py-1.5 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-2"
            />
          </div>
        </div>
        <div>
          <div className="mb-1">{t("End Date")}</div>
          <div>
            <input
              type="date"
              name="endDate"
              value={selectedFilter.endDate}
              upIcon={faAngleUp}
              downIcon={faAngleDown}
              onChange={handleFilterChange}
              openTopPosition="top-1.5"
              closeTopPosition="top-1.5"
              placeholder="End Date"
              className="border w-full focus:border-[#2D2E33] border-[#D1D5DB] text-sm text-gray-800 py-1.5 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-2"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;
