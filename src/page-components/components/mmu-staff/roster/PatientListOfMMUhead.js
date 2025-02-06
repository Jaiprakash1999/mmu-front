import React, { useState } from "react";
import ListLoader from "../../../common-components/ListLoader";
import backArrow from "../../../../images/back_arrow.svg";
import Pagination from "../../../common-components/Pagination";
import { useTranslation } from "react-i18next";
import { firstLetterCapital } from "../../../utils/firstLetterCapital";
import moment from "moment";
import { USER_TYPE } from "../../../utils/userType";

const PatientListOfMMUhead = ({
  setActiveComponent = () => {},
  patientList = [],
  isPatientListLoading = false,
  selectedItem = {},
  setSelectedItem = () => {},
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { t } = useTranslation();
  const { userType, name } = selectedItem || {};
  const handleBack = () => {
    setSelectedItem({});
    setActiveComponent("staff");
  };
  return (
    <div>
      <div className="p-5 text-primary text-sm">
        <div className="flex text-base mb-2">
          <button onClick={handleBack}>
            <img src={backArrow} alt="backArrow" />
          </button>
          <h1 className="ms-5">{t("Patient List")}</h1>
        </div>
        <div className="flex text-base items-center mb-5">
          <div className="flex items-center">
            <div className="text-secondary">{t("MMU Name")} : </div>
            <div className="ms-2">
              {name} ({USER_TYPE[userType] || "--"})
            </div>
          </div>
        </div>
        <div className="border mb-16">
          <div className="grid text-base border-b uppercase items-center grid-cols-6 bg-[#F9FAFB] text-[#6B7280]">
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Patient Name")}
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">{t("Address")}</div>
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Managed by")}
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Booked at")}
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
                  name = "",
                  address = "",
                  chiefComplaint = [],
                  followUpDate = "",
                  createdBy = "",
                  createdAt,
                } = item || {};
                return (
                  <div
                    key={index}
                    className="grid hover:bg-[#F9FAFF] grid-cols-6 border-b last:border-b-0 items-center"
                  >
                    <div className="p-2">{name}</div>
                    <div className="p-2">{address || "--"}</div>
                    <div className="p-2">{createdBy} </div>
                    <div className="p-2">
                      {moment(createdAt).format("DD-MM-YYYY | hh:mm A")}{" "}
                    </div>
                    <div className="items-center flex-wrap flex-shrink-0 flex p-2  ">
                      {chiefComplaint.map((item, index) => {
                        return (
                          <div key={index} className="me-1">
                            {firstLetterCapital(item)}
                            {index === chiefComplaint.length - 1 ? null : ","}
                          </div>
                        );
                      })}
                    </div>
                    <div className="p-2">{followUpDate || "--"}</div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
      <div
        className="bg-white w-[95.6%] fixed bottom-0 p-3"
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
