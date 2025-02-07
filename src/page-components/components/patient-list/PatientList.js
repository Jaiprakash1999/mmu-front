import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import useGetAllPatient from "./hooks/useGetAllPatient";
import SearchInput from "../../common-components/SearchInput";
import Pagination from "../../common-components/Pagination";
import ListLoader from "../../common-components/ListLoader";
import { DATA } from "./dummyData";
import AlertButton from "../../common-components/Buttons/AlertButton";
import { FaAngleDown, FaAngleUp } from "react-icons/fa6";
import useDeletePatient from "./hooks/useDeletePatient";
import { ToastContainer } from "react-toastify";

const PatientList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [inputValue, setInputValue] = useState("");
  const { t } = useTranslation();
  const [isAccordian, setIsAccordian] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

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

  const handleChange = (e) => {
    const { value } = e.target | {};
    setInputValue(value);
  };
  const { patientList, isPatientListLoading, getPatientList } =
    useGetAllPatient({
      inputValue,
    });
  const { onDelete, isPatientDeleting } = useDeletePatient({ getPatientList });

  return (
    <div>
      <ToastContainer />
      <div className="p-5 text-primary text-sm">
        <div className="flex text-base items-center justify-between mb-2">
          <h1 className="ms-5">{t("Patient List")}</h1>
          <div className="w-1/3">
            <SearchInput inputValue={inputValue} onChange={handleChange} />
          </div>
        </div>

        <div className="border mb-16 mt-5">
          <div className="grid text-base border-b uppercase items-center grid-cols-7 bg-[#F9FAFB] text-[#6B7280]">
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Patient ID")}
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Patient Name")}
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">{t("Address")}</div>
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Gender")} ({t("Age")})
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">
              {t("Blood Group")}
            </div>
            <div className="border-r p-2 border-[#D7D7D7]">{t("Tag")}</div>
          </div>
          <div>
            {isPatientListLoading ? (
              <ListLoader />
            ) : (
              patientList.map((item, index) => {
                const {
                  id,
                  name,
                  gender,
                  age,
                  patientTag,
                  address,

                  bloodGroup,
                  registrationTag,
                  registrationDate,
                  registeredBy,
                  lastAppointmentDate,
                  upcomingAppointmentDate,
                  lastChiefComplaint,
                  currentChiefComplaint,
                } = item || {};

                return (
                  <div
                    key={id}
                    className="border-b last:border-b-0 border-[#E7F4FF]"
                  >
                    <div
                      key={index}
                      className="grid hover:bg-[#F9FAFF] grid-cols-7  items-center"
                    >
                      <div className="p-3">{id}</div>
                      <div className="p-3">{name || "--"}</div>
                      <div className="p-3">{address || "--"} </div>
                      <div className="p-3">
                        {gender} ({age || "--"})
                      </div>
                      <div className="p-3  ">{bloodGroup || "--"}</div>
                      <div className="p-3  ">{patientTag || "--"}</div>
                      <div className="p-3 flex  justify-between items-center">
                        <AlertButton
                          disabled={isPatientDeleting}
                          onClick={() => {
                            setSelectedId(id);
                            onDelete(id);
                          }}
                          buttonName={
                            selectedId === id && isPatientDeleting
                              ? "Deleting..."
                              : `${t("Delete")}`
                          }
                          width="w-1/2"
                        />
                        <button onClick={() => handleMultipleAccordian(id)}>
                          {isAccordian.includes(id) ? (
                            <FaAngleUp />
                          ) : (
                            <FaAngleDown />
                          )}
                        </button>
                      </div>
                    </div>
                    {isAccordian.includes(id) ? (
                      <div className="grid grid-cols-6">
                        <div className=" px-2   py-3">
                          <div className="text-sm text-secondary">
                            {t("Registered At")}
                          </div>
                          <div className="">{registrationDate || "--"}</div>
                        </div>
                        <div className="px-2 py-3">
                          <div className="text-sm text-secondary">
                            {t("Registered By")}
                          </div>
                          <div className="">{registeredBy || "--"}</div>
                        </div>

                        <div className="px-2 py-3">
                          <div className="text-sm text-secondary">
                            {t("Last")} {t("Chief Complaint")}
                          </div>
                          <div>{lastChiefComplaint || "--"}</div>
                        </div>
                        <div className="px-2 py-3">
                          <div className="text-sm text-secondary">
                            {t("Current")} {t("Chief Complaint")}
                          </div>
                          <div>{currentChiefComplaint || "--"}</div>
                        </div>
                        <div className=" px-2 py-3">
                          <div className="text-sm text-secondary">
                            {t("Last")} {t("Appointment Date")}
                          </div>
                          <div>{lastAppointmentDate || "--"}</div>
                        </div>
                        <div className="px-2 gap-1 py-3">
                          <div className="text-sm text-secondary">
                            {t("Upcoming")} {t("Appointment Date")}
                          </div>
                          <div className="">
                            {upcomingAppointmentDate || "--"}
                          </div>
                        </div>
                      </div>
                    ) : null}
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

export default PatientList;
