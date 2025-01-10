import React, { useState } from "react";
import Pagination from "../../common-components/Pagination";
import PrimaryButton from "../../common-components/Buttons/PrimaryButton";
import { upcomingAppointments } from "./dummyData";

const PatientUpcomingAppointment = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div>
      <div className="border">
        <div className="flex w-full  items-center uppercase bg-[#F9FAFB] text-sm font-medium text-gray-800">
          <div className="w-[10%] flex justify-center items-center py-3 border-[#B6B6B6] border-r">
            Patient ID
          </div>
          <div className="w-[5%] flex justify-center items-center py-3 border-[#B6B6B6] border-r">
            MMU{" "}
          </div>
          <div className="w-[10%] py-3 flex justify-center border-[#B6B6B6] border-r">
            Chief COMPlAINT
          </div>
          <div className="w-[10%] py-3 ps-2 border-[#B6B6B6] border-r">
            Comorbidity
          </div>
          <div className="w-[20%] py-3 px-2 border-[#B6B6B6] border-r">
            Medications
          </div>
          <div className="w-[20%] ps-2 py-3 border-[#B6B6B6] border-r">
            Lab-investigations
          </div>
          <div className="w-[12%] flex justify-center py-3 border-[#B6B6B6] border-r">
            Appointment Date
          </div>
          <div className="w-[13%] flex justify-center py-3">
            Add to Appointment
          </div>
        </div>
        {upcomingAppointments.map((appointments, index) => {
          const {
            patientId,
            chiefComplaint,
            medications,
            labInvestigations,
            comorbidity,
            mmuNo,
            followUpDate,
          } = appointments || {};
          return (
            <div
              key={index}
              className="flex border-b last:border-b-0 border-[#E7F4FF]"
            >
              <div className="w-[10%] items-center justify-center px-2 flex flex-shrink-0 flex-wrap py-3 border-[#B6B6B6] border-r">
                {patientId}
              </div>
              <div className="w-[5%] items-center justify-center flex flex-shrink-0 flex-wrap py-3 border-[#B6B6B6] border-r">
                {mmuNo}{" "}
              </div>
              <div className="w-[10%] px-2 py-3 flex flex-wrap flex-shrink-0 border-[#B6B6B6] border-r">
                {chiefComplaint}
              </div>
              <div className="w-[10%] px-2 flex-wrap flex-shrink-0 flex py-3 border-[#B6B6B6] border-r">
                {comorbidity}
              </div>
              <div className="w-[20%] px-2 flex flex-wrap gap-1  py-3 border-[#B6B6B6] border-r">
                {medications.map((medication, index) => {
                  return (
                    <div key={index} className=" flex-shrink-0">
                      {medication}
                      {index === medications.length - 1 ? null : ","}
                    </div>
                  );
                })}
              </div>
              <div className="w-[20%] flex px-2 flex-wrap gap-1 py-3 border-[#B6B6B6] border-r">
                {labInvestigations.map((lab, index) => {
                  return (
                    <div key={index} className="text-center flex flex-shrink-0">
                      {lab}
                      {index === labInvestigations.length - 1 ? null : ","}
                    </div>
                  );
                })}
              </div>
              <div className="w-[12%] flex flex-shrink-0 justify-center items-center py-3 border-[#B6B6B6] border-r">
                {followUpDate}
              </div>
              <div className="w-[13%] flex justify-center items-center">
                <PrimaryButton buttonName="Add" width="w-1/2" />
              </div>
            </div>
          );
        })}
      </div>
      <div
        className="my-5 p-3"
        style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.5)" }}
      >
        <Pagination
          countsPerPage={5}
          totalRecords={upcomingAppointments.length}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default PatientUpcomingAppointment;
