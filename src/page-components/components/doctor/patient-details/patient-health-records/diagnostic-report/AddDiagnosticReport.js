import React, { useState } from "react";
import SecondaryButton from "../../../../../common-components/Buttons/SecondaryButton";
import FileUpload from "../../../../../../images/file_upload.svg";
import TertiaryButton from "../../../../../common-components/Buttons/TertiaryButton";
import PrimaryButton from "../../../../../common-components/Buttons/PrimaryButton";
import Modal from "../../../../../common-components/Modal";
import { formatDateTime } from "../../../../../utils/formatDateTime";
import useAddDiagnosticReport from "../hooks/useAddDiagnosticReport";

const AddDiagnosticReport = ({
  setActiveHealthTab = () => {},
  activeHealthTab = "",
  getAvailableRecord = () => {},
}) => {
  const [diagnosticReportInfo, setDiagnosticReportInfo] = useState({
    reportType: "",
    reportCreatedDate: formatDateTime(new Date()),
    reportCategory: "",
    testName: "",
    reportConclusion: "",
  });

  const handleDiagnosticReport = (e) => {
    const { name, value } = e.target || {};
    setDiagnosticReportInfo((prev) => ({ ...prev, [name]: value }));
  };

  const onReset = () => {
    setDiagnosticReportInfo({
      reportType: "",
      reportCreatedDate: formatDateTime(new Date()),
      reportCategory: "",
      testName: "",
      reportConclusion: "",
    });
  };

  const { onDianosticReport, isAddingDiagnostic } = useAddDiagnosticReport({
    diagnosticReportInfo,
    setActiveHealthTab,
    getAvailableRecord,
  });

  return (
    <div className="text-sm text-[#2D2E33">
      <Modal
        showModal={activeHealthTab === "diagnostic_report" ? true : false}
        onClose={() => setActiveHealthTab("")}
        modalHeight="min-h-1/2"
        modalWidth="w-[90%]"
      >
        <div className="py-4 px-6">
          <h1 className="text-[#2D2E33 text-base  font-medium">
            Diagnostic Report
          </h1>
          <div className="flex py-4">
            <div className="w-8/12">
              <div className="mb-5">
                <h1 className="font-medium bg-[#ECECED] py-1 rounded ps-4">
                  Report Type
                </h1>
                <div className="flex ps-4 mt-2 justify-between flex-wrap">
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Report Type</div>
                    <div>
                      <input
                        type="text"
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Report type"
                        name="reportType"
                        onChange={handleDiagnosticReport}
                        value={diagnosticReportInfo.reportType}
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2">
                      Report Created Date
                    </div>
                    <div>
                      <input
                        type="date"
                        className="pb-1 uppercase placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Report Created Date"
                        name="reportCreatedDate"
                        onChange={handleDiagnosticReport}
                        value={diagnosticReportInfo.reportCreatedDate}
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Report Category</div>
                    <div>
                      <input
                        type="text"
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Report Category"
                        name="reportCategory"
                        onChange={handleDiagnosticReport}
                        value={diagnosticReportInfo.reportCategory}
                      />
                    </div>
                  </div>
                  <div className="my-2 w-1/4">
                    <div className="text-[#5E6066] mb-2.5">Test Name</div>
                    <div>
                      <input
                        type="text"
                        className="pb-1 placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Test Name"
                        name="testName"
                        value={diagnosticReportInfo.testName}
                        onChange={handleDiagnosticReport}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mb-5">
                <h1 className="font-medium bg-[#ECECED] py-1 rounded ps-4">
                  Details
                </h1>
                <div className="flex mt-2 ps-4 gap-5 flex-wrap">
                  <div className="my-2 w-full">
                    <div className="text-[#5E6066] mb-2.5">
                      Report Conclusion
                    </div>
                    <div>
                      <input
                        type="text"
                        className="pb-1 w-full placeholder:text-[#C6C7C9] text-[#2D2E33] focus:outline-none border-b"
                        placeholder="Type Conclusion"
                        value={diagnosticReportInfo.reportConclusion}
                        onChange={handleDiagnosticReport}
                        name="reportConclusion"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-5 justify-end">
                <TertiaryButton
                  buttonName="Reset"
                  width="w-fit"
                  onClick={onReset}
                />
                <PrimaryButton
                  buttonName="Submit"
                  width="w-fit"
                  onClick={onDianosticReport}
                  disabled={isAddingDiagnostic}
                />
              </div>
            </div>
            <div className="text-[#7F8185] flex flex-col items-center w-[10%] justify-center">
              <div className="flex flex-col items-center">
                <div className="border-l h-32"></div>
                <div>or</div>
                <div className="border-l h-32"></div>
              </div>
            </div>
            <div className="border-dashed h-fit border gap-3 flex flex-col rounded-lg py-6 px-12 bg-[#F9FAFB] border-[#C6C7C9] justify-center items-center">
              <div className="flex gap-2 justify-center flex-col">
                <img
                  src={FileUpload}
                  alt="FileUpload"
                  className="h-12 w-12 mx-auto"
                />
                <h1 className="text-[#2D2E33] text-sm">
                  Drag & Drop File to Upload
                </h1>
                <h1 className="text-[#7F8185] mx-auto">.png/ .jpg/ .pdf</h1>
              </div>
              <div>or</div>
              <SecondaryButton buttonName="Browse Files" />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AddDiagnosticReport;
