import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import file from "../../../../../../images/file.svg";

const HealthDocRecord = ({
  HealthDocumentRecord = [],
  handleCheckBoxChange = () => {},
  selectedItem,
  setSelectedItem,
}) => {
  return (
    <div className="ms-10">
      <div className="flex items-center mt-3 ">
        <div className="flex items-center gap-3 w-[95%]">
          <button
            onClick={() =>
              setSelectedItem((prev) => ({
                ...prev,
                isHealthDocumentRecord: !prev.isHealthDocumentRecord,
              }))
            }
          >
            <FontAwesomeIcon
              icon={
                selectedItem.isHealthDocumentRecord ? faAngleUp : faAngleDown
              }
            />
          </button>
          <div>
            <input type="checkbox" />
          </div>
          <div>Health Document</div>
        </div>
        <div className="">{HealthDocumentRecord.length}</div>
      </div>
      {selectedItem.isHealthDocumentRecord ? (
        <div>
          {HealthDocumentRecord?.map((healthDoc, index) => {
            const { id, display, linked } = healthDoc || {};
            return (
              <div className="p-4 items-center flex border-b" key={index}>
                <div className="text-[#4C6AF7]  w-[78.5%] gap-3 items-center flex ms-6 border-[#D8E3FF]">
                  <div>
                    {!linked && (
                      <input
                        type="checkbox"
                        onChange={() => handleCheckBoxChange(id)}
                      />
                    )}
                  </div>
                  <div className="mb-1">
                    <img src={file} alt="file" />
                  </div>
                  <div>
                    {id} ({display})
                  </div>
                </div>
                <div>{linked === true ? "Linked" : "Un Linked"}</div>
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

export default HealthDocRecord;
