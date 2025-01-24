import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import React from "react";
import Select from "../../common-components/Select";
import useGetStateDistTehsil from "./hooks/useGetStateDistTehsil";
import { formatArray } from "../../utils/formateArray";
import { useTranslation } from "react-i18next";

const Filter = ({ handleFilterChange = () => {} }) => {
  const { t } = useTranslation();
  const { state, district, tehsil } = useGetStateDistTehsil();

  return (
    <div className="flex justify-between">
      <div className="grid grid-cols-3 gap-x-5 w-[60%] ">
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
      </div>
      <div className="w-[20%]">
        <div className="mb-1">{t("Time Period")}</div>
        <div>
          <Select
            options={[
              { label: "Till next 1 month", value: "Till next 1 month" },
            ]}
            upIcon={faAngleUp}
            downIcon={faAngleDown}
            openTopPosition="top-1.5"
            closeTopPosition="top-1.5"
            placeholder="Time..."
            name="timePeriod"
            onChange={handleFilterChange}
          />
        </div>
      </div>
    </div>
  );
};

export default Filter;
