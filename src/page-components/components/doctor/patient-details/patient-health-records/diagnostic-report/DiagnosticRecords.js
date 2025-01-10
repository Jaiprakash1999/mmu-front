import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import file from "../../../../../../images/file.svg";
import useGetSelectedDiagnostic from "../hooks/useGetSelectedDiagnostic";
import SelectedDiagnosticReport from "./SelectedDiagnosticReport";

const DiagnosticReports = ({
  DiagnosticReport = [],
  handleCheckBoxChange = () => {},
  selectedItem = {},
  setSelectedItem = () => {},
}) => {
  const [isSelectedReport, setIsSelectedReport] = useState(false);

  const { diagnosticData, isDiagnosticeLoading, getSelectedDiagnostic } =
    useGetSelectedDiagnostic({ setIsSelectedReport });
  const [selectedName, setSelectedName] = useState(null);

  return (
    <div className="ms-10">
      <div className="flex items-center mt-3 ">
        <div className="flex items-center gap-3 w-[95%]">
          <button
            onClick={() =>
              setSelectedItem((prev) => ({
                ...prev,
                isDiagnosticReport: !prev.isDiagnosticReport,
              }))
            }
          >
            <FontAwesomeIcon icon={faAngleDown} />
          </button>
          <div>
            <input type="checkbox" />
          </div>
          <div>Diagnostic Report</div>
        </div>
        <div className="">{DiagnosticReport.length}</div>
      </div>
      {selectedItem.isDiagnosticReport ? (
        <div>
          {DiagnosticReport?.map((diagnostic, index) => {
            const { id, display, linked, fhirId } = diagnostic || {};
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
                  <button
                    onClick={() => {
                      getSelectedDiagnostic(fhirId);
                      setSelectedName(id);
                    }}
                    disabled={isDiagnosticeLoading}
                  >
                    {id} ({display})
                  </button>
                </div>
                <div>{linked === true ? "Linked" : "Un Linked"}</div>
              </div>
            );
          })}
        </div>
      ) : null}
      {isSelectedReport ? (
        <SelectedDiagnosticReport
          isSelectedReport={isSelectedReport}
          setIsSelectedReport={setIsSelectedReport}
          diagnosticData={diagnosticData}
          name={selectedName}
        />
      ) : null}
    </div>
  );
};

export default DiagnosticReports;
