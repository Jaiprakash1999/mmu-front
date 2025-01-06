import React from "react";
import { PATIENT_DATA } from "./dummyData";
import { startCase } from "../../utils/startCase";

const PatientStats = () => {
  return (
    <div>
      <div className="grid grid-cols-3 gap-4">
        <div
          className="flex h-40 w-52 p-5 flex-shrink-0 flex-col text-center justify-center items-center"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div className="text-[#6C8BFC] font-semibold text-lg mb-3">
            {PATIENT_DATA.noOfDuePatientForFollowUp}
          </div>
          <div className="">No. of Patients due for Follow Up</div>
        </div>
        <div
          className="flex h-40 w-52 p-5 flex-shrink-0 flex-col text-center  justify-center items-center"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div className="text-[#6C8BFC] font-semibold text-lg mb-3">
            {PATIENT_DATA.noOfPatientsWithScheduledBabyDeliveries}
          </div>
          <div>Patients with scheduled baby deliveries</div>
        </div>
        <div
          className="flex h-40 w-52 p-5 flex-shrink-0 flex-col text-center justify-center items-center"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div className="text-[#6C8BFC] font-semibold text-lg mb-3">
            {PATIENT_DATA.patientFlaggedForVaccination}
          </div>
          <div>Patients flagged for vaccination</div>
        </div>
      </div>
      <div className="flex w-full mt-5">
        <div className="w-[68.5%]">
          <div className="grid grid-cols-2 w-full">
            <div
              className="flex h-40 w-52 p-5 flex-shrink-0 flex-col text-center justify-center items-center"
              style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
            >
              <div className="text-[#6C8BFC] font-semibold text-lg mb-3">
                {PATIENT_DATA.patientFlaggedForTest}
              </div>
              <div>Patients flagged for tests</div>
            </div>
            <div
              className="flex h-40 w-52 p-5 flex-shrink-0 flex-col text-center justify-center items-center"
              style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
            >
              <div className="text-[#6C8BFC] font-semibold text-lg mb-3">
                {PATIENT_DATA.patientsReferredToSpecialisedCare}
              </div>
              <div>Patients referred to specialised care</div>
            </div>
          </div>
          <div
            style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
            className="mt-5 w-[96%] text-center p-5"
          >
            <div className="flex justify-center items-center">
              Gender ratio Breakdown
            </div>
            <div className="grid grid-cols-3 text-sm font-light">
              <div>
                <div className="text-[#6C8BFC] text-center font-semibold pt-4 pb-2 text-lg">
                  {PATIENT_DATA.genderRatioBreakdown.male}
                </div>
                <div>Male </div>
              </div>
              <div>
                <div className="text-[#6C8BFC] text-center font-semibold pt-4 pb-2 text-lg">
                  {PATIENT_DATA.genderRatioBreakdown.female}
                </div>
                <div>Females</div>
              </div>
              <div>
                <div className="text-[#6C8BFC] text-center font-semibold pt-4 pb-2 text-lg">
                  {PATIENT_DATA.genderRatioBreakdown.others}
                </div>
                <div>Others </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="w-[31.5%]"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div className="text-[#6C8BFC] text-center font-semibold pt-4 pb-2 text-lg">
            Top Diagnosis
          </div>
          {PATIENT_DATA.topDiagnosis.map((diagnosis, index) => {
            return (
              <div key={index} className="text-primary">
                {Object.entries(diagnosis).map(([key, value]) => {
                  return (
                    <div
                      key={key}
                      className="flex border-b last:border-b-0 p-2 justify-between"
                    >
                      <span className="font-light">{startCase(key)}</span>
                      <span className="ms-2  font-medium">{value}</span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        className="mt-5 text-center p-5"
      >
        <div className="flex justify-center items-center">
          Age ratio Breakdown
        </div>
        <div className="grid grid-cols-4 text-sm font-light">
          <div className="">
            <div className="text-[#6C8BFC] text-center font-semibold pt-4 pb-2 text-lg">
              {PATIENT_DATA.ageRatioBreakDown.children}
            </div>
            <div>Male </div>
            <div>(0 - 6 years)</div>
          </div>
          <div>
            <div className="text-[#6C8BFC] text-center font-semibold pt-4 pb-2 text-lg">
              {PATIENT_DATA.ageRatioBreakDown.youngAdults}
            </div>
            <div>Teens and Young Adults (6 - 24 years)</div>
          </div>
          <div>
            <div className="text-[#6C8BFC] text-center font-semibold pt-4 pb-2 text-lg">
              {PATIENT_DATA.ageRatioBreakDown.adults}
            </div>
            <div>Adults </div>
            <div>(24 - 44 years)</div>
          </div>
          <div>
            <div className="text-[#6C8BFC] text-center font-semibold pt-4 pb-2 text-lg">
              {PATIENT_DATA.ageRatioBreakDown.elders}
            </div>
            <div>Elders </div>
            <div>(45 above)</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientStats;
