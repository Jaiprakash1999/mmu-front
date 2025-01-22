import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import file from "../../../../../../images/file.svg";
import useGetSelectedWellnessRecord from "../hooks/useGetSelectedWellnessRecord";
import SelectedWellnessRecord from "./SelectedWellnessRecord";

const WellnessRecords = ({ WellnessRecord = [] }) => {
  const [isSelectedRecord, setIsSelectedRecord] = useState(false);
  const { wellnessData, isWellnessDataLoading, getSelectedWellnessData } =
    useGetSelectedWellnessRecord({ setIsSelectedRecord });
  const [slectedName, setSelectedName] = useState(null);
  return (
    <div className="ms-10">
      {WellnessRecord?.map((wellness, index) => {
        const { id, linked, display, fhirId } = wellness || {};
        return (
          <div className="p-4 items-center flex border-b" key={index}>
            <div className="text-[#4C6AF7]  w-[78.5%] gap-3 items-center flex ms-6 border-[#D8E3FF]">
              <div className="mb-1">
                <img src={file} alt="file" />
              </div>
              <button
                onClick={() => {
                  getSelectedWellnessData(fhirId);
                  setSelectedName(id);
                }}
                disabled={isWellnessDataLoading}
              >
                {id} ({display})
              </button>
            </div>
            <div>{linked === true ? "Linked" : "Un Linked"}</div>
          </div>
        );
      })}

      {isSelectedRecord ? (
        <SelectedWellnessRecord
          wellnessData={wellnessData}
          isSelectedRecord={isSelectedRecord}
          setIsSelectedRecord={setIsSelectedRecord}
          name={slectedName}
        />
      ) : null}
    </div>
  );
};

export default WellnessRecords;
