import React, { useState } from "react";
import Pagination from "../../common-components/Pagination";
import PrimaryButton from "../../common-components/Buttons/PrimaryButton";
import ListLoader from "../../common-components/ListLoader";
import { startCase } from "../../utils/startCase";
import { FaAngleDown, FaAngleUp } from "react-icons/fa6";
import { firstLetterCapital } from "../../utils/firstLetterCapital";
import useBookFollowUp from "./hooks/useBookFollowUp";
import { findDate } from "../../utils/findDate";
import moment from "moment";
import { useTranslation } from "react-i18next";

const PatientUpcomingAppointment = ({
  visitKPIdata = [],
  isVisitKPIloading = false,
}) => {
  const { t } = useTranslation();
  const [isAccordian, setIsAccordian] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const handleMultipleAccordian = async (id) => {
    const newIsAccordian = [...isAccordian];
    if (newIsAccordian.includes(id)) {
      const filterId = newIsAccordian.filter(
        (accordianId) => accordianId !== id
      );
      setIsAccordian(filterId);
    } else {
      const filterId = [...isAccordian, id];
      setIsAccordian(filterId);
    }
  };

  const { isCheckInLoading, onCheckIn } = useBookFollowUp();

  return (
    <div>
      <div className="border">
        <div className="grid grid-cols-6 items-center uppercase bg-[#F9FAFB] text-sm font-medium text-gray-800">
          <div className=" justify-center px-2 items-center py-3 border-[#B6B6B6] border-r">
            {t("Patient ID")}
          </div>
          <div className=" justify-center px-2 items-center py-3 border-[#B6B6B6] border-r">
            {t("Patient Name")}
          </div>
          <div className="justify-center px-2 items-center py-3 border-[#B6B6B6] border-r">
            {t("MMU")}
          </div>
          <div className="py-3 px-2  justify-center border-[#B6B6B6] border-r">
            {t("Chief COMPlAINT")}
          </div>

          <div className=" justify-center px-2 py-3 border-[#B6B6B6] border-r">
            {t("Appointment Date")}
          </div>
          <div className="justify-center px-2 py-3">
            {t("Add to Appointment")}
          </div>
        </div>
        {isVisitKPIloading ? (
          <ListLoader />
        ) : (
          visitKPIdata?.map((appointments) => {
            const {
              id,
              patientId,
              chiefComplaint = [],
              medications,
              investigations,
              diagnosis,
              mmuUnit,
              followUpDate,
              name,
              visitType,
            } = appointments || {};
            const daysToAdd = parseInt(followUpDate?.split(" ")?.[0]);
            const futureDate = findDate(daysToAdd);
            const followUp = moment(futureDate).format("DD-MM-yyyy");

            return (
              <div
                key={id}
                className="border-b last:border-b-0 border-[#E7F4FF]"
              >
                <div className="grid grid-cols-6 ">
                  <div className=" items-center justify-center px-2  flex-shrink-0 flex-wrap py-3">
                    {patientId}
                  </div>
                  <div className=" items-center justify-center px-2  flex-shrink-0 flex-wrap py-3">
                    {name}
                  </div>
                  <div className="px-2 items-center justify-center  flex-shrink-0 flex-wrap py-3">
                    {startCase(mmuUnit)}
                  </div>
                  <div className=" px-2 py-3 items-center flex flex-wrap flex-shrink-0">
                    {chiefComplaint.map((item, index) => {
                      return (
                        <div key={index} className="me-1">
                          {firstLetterCapital(item)}
                          {index === chiefComplaint.length - 1 ? null : ","}
                        </div>
                      );
                    })}
                  </div>
                  <div className="px-2 flex-shrink-0 justify-center items-center py-3">
                    {followUp}
                  </div>
                  <div className="px-2 flex  justify-between items-center">
                    <PrimaryButton
                      onClick={() => {
                        onCheckIn(appointments);
                      }}
                      buttonName={
                        isCheckInLoading ? "Adding..." : `${t("Add")}`
                      }
                      width="w-1/2"
                      disabled={visitType === "FOLLOWUP" || isCheckInLoading}
                    />
                    <button
                      disabled={visitType === "FOLLOWUP"}
                      onClick={() => handleMultipleAccordian(id)}
                    >
                      {isAccordian.includes(id) ? (
                        <FaAngleUp />
                      ) : (
                        <FaAngleDown />
                      )}
                    </button>
                  </div>
                </div>
                {isAccordian.includes(id) ? (
                  <div className="grid grid-cols-3">
                    <div className=" px-2 flex-shrink-0  py-3">
                      <div className="text-base text-secondary">
                        {t("Diagnosis")} :{" "}
                      </div>
                      <div className="flex flex-wrap">
                        {diagnosis.map((diagnos, index) => {
                          return (
                            <div
                              key={index}
                              className=" flex me-1 flex-shrink-0"
                            >
                              {firstLetterCapital(diagnos)}
                              {index === diagnosis.length - 1 ? null : ","}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="px-2 flex-wrap gap-1  py-3">
                      <div className="text-base text-secondary">
                        {t("Medications")} :{" "}
                      </div>
                      <div className="flex flex-wrap">
                        {medications.map((medication, index) => {
                          return (
                            <div
                              key={index}
                              className="me-1 flex flex-shrink-0"
                            >
                              {firstLetterCapital(medication)}
                              {index === medications.length - 1 ? null : ","}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex px-2 flex-wrap gap-1 py-3">
                      <div className="text-base text-secondary">
                        {t("Lab Investigations")} :
                      </div>
                      <div className="flex flex-wrap">
                        {investigations.map((lab, index) => {
                          return (
                            <div
                              key={index}
                              className="text-center me-1 flex flex-shrink-0"
                            >
                              {firstLetterCapital(lab)}
                              {index === investigations.length - 1 ? null : ","}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>
      <div
        className="my-5 p-3"
        style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.5)" }}
      >
        <Pagination
          countsPerPage={10}
          totalRecords={visitKPIdata.length}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default PatientUpcomingAppointment;
