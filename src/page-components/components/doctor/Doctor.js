import React, { useState } from "react";
import DoctorHeader from "./header/DoctorHeader";
import PatientDetails from "./patient-details/PatientDetails";
import ReferalModal from "./ReferalModal";
import PatientHealthRecord from "./patient-details/patient-health-records/PatientHealthRecord";
import useGetAllRecord from "./patient-details/patient-health-records/hooks/useGetAllRecord";

const Doctor = () => {
  const [referalModal, setReferalModal] = useState(false);
  const [activePatientDetailsTab, setActivePatientDetailsTab] =
    useState("health_records");

  const { patientRecord, isRecordLoading, getAllPatientRecord } =
    useGetAllRecord();
  const { vitalForms = {} } = patientRecord || {};

  return (
    <div className="w-full relative">
      <div className="w-full border-b border-[#D8E3FF] bg-white fixed">
        <DoctorHeader setReferalModal={setReferalModal} />
      </div>
      <div className="w-full">
        <div style={{ paddingTop: "47px" }} className="flex w-full">
          <div
            className="w-full"
            // className={`${activeTab === null ? "w-[96%]" : "w-[71%]"} mr-auto`}
          >
            <div className="w-full fixed">
              <PatientDetails
                activePatientDetailsTab={activePatientDetailsTab}
                setActivePatientDetailsTab={setActivePatientDetailsTab}
                vitalForms={vitalForms}
                isWellDataLoading={isRecordLoading}
              />
            </div>
            <div className="w-full mt-56 p-8">
              {activePatientDetailsTab === "health_records" && (
                <PatientHealthRecord
                  patientRecord={patientRecord}
                  getAllPatientRecord={getAllPatientRecord}
                  isRecordLoading={isRecordLoading}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      {referalModal ? (
        <ReferalModal
          referalModal={referalModal}
          setReferalModal={setReferalModal}
        />
      ) : null}
    </div>
  );
};

export default Doctor;
