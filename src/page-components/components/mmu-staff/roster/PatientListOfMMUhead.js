import React, { useState } from "react";
import useGetPatientListOfMMUhead from "./hooks/useGetPatientListOfMMUhead";
import ListLoader from "../../../common-components/ListLoader";
import backArrow from "../../../../images/back_arrow.svg";
import Pagination from "../../../common-components/Pagination";
import RenderTooltipComponent from "../../../common-components/RenderTooltipComponent";
import { useTranslation } from "react-i18next";

const PatientListOfMMUhead = ({ setActiveComponent = () => {} }) => {
  const { patientList, isPatientListLoading } = useGetPatientListOfMMUhead();
  const [currentPage, setCurrentPage] = useState(1);
  const { t } = useTranslation();

  return (
    <div>
      <div className="p-5">
        <div className="flex mb-2">
          <button onClick={() => setActiveComponent("staff")}>
            <img src={backArrow} alt="backArrow" />
          </button>
          <h1 className="ms-5">{t("Patient List")}</h1>
        </div>
        <div className="flex items-center mb-5">
          <div className="flex items-center">
            <div>{t("MMU Details")} : </div>
            <div className="ms-2">{t("MMU-1")}</div>
          </div>
          <div className="flex ms-10 items-center">
            <div>{t("MMU Head")} : </div>
            <div className="ms-2">Ravi Mehta</div>
          </div>
        </div>
        <div className="border mb-16">
          <div className="grid border-b uppercase items-center grid-cols-6 bg-[#F9FAFB] text-[#6B7280]">
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Patient ID")}
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Patients Name")}
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">{t("Address")}</div>
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("MOBILE NUMBER")}
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Chief Complaint")}
            </div>
            <div className="p-2">{t("Follow up date")}</div>
          </div>
          <div>
            {isPatientListLoading ? (
              <ListLoader />
            ) : (
              patientList.map((item, index) => {
                const {
                  patientID,
                  patientName,
                  address,
                  mobileNumber,
                  chiefComplaint,
                  followUpDate,
                } = item || {};
                return (
                  <div
                    key={index}
                    className="grid hover:bg-[#F9FAFF] grid-cols-6 border-b last:border-b-0 items-center"
                  >
                    <div className="p-2">{patientID}</div>
                    <div className="p-2">{patientName}</div>
                    <div className="p-2">
                      <RenderTooltipComponent
                        content={address}
                        maxLength={20}
                      />
                    </div>
                    <div className="p-2">{mobileNumber} </div>
                    <div className="p-2">{chiefComplaint}</div>
                    <div className="p-2">{followUpDate}</div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
      <div
        className="bg-white w-[85%] fixed bottom-0 p-3"
        style={{ boxShadow: "0px 0px 1px rgba(0,0,0,0.2)" }}
      >
        <Pagination
          totalRecords={patientList.length}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default PatientListOfMMUhead;
