import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import React from "react";
import Select from "../../common-components/Select";

const Filter = ({ handleFilterChange = () => {} }) => {
  return (
    <div className="flex justify-between">
      <div className="grid grid-cols-3 gap-x-5 w-[60%] ">
        <div>
          <div className="mb-1">State</div>
          <div>
            <Select
              name="state"
              options={[{ label: "Telangana", value: "Telangana" }]}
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
          <div className="mb-1">District</div>
          <div>
            <Select
              name="district"
              options={[{ label: "Jagtial", value: "Jagtial" }]}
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
          <div className="mb-1">Tehsil</div>
          <div>
            <Select
              name="tehshil"
              options={[{ label: "Raikal", value: "Raikal" }]}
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
        <div className="mb-1">Time Period</div>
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
