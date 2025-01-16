import React, { useEffect, useState } from "react";
import { FaEllipsisVertical } from "react-icons/fa6";
import CancellAppointment from "./CancellAppointment";
import { useNavigate } from "react-router-dom";
import ListLoader from "../../../../common-components/ListLoader";
import { startCase } from "../../../../utils/startCase";
import { ToastContainer } from "react-toastify";
import useGetAllVisit from "./hooks/useGetAllVisit";
import { firstLetterCapital } from "../../../../utils/firstLetterCapital";

const STATUS_COLOR_MAPPING = {
  UPCOMING: "bg-[#E1EFFE] text-[#1F5084]",
  Completed: "bg-[#DEF7EC] text-[#03543F]",
  Cancelled: "bg-[#FDE8E8] text-[#9B1C1C]",
  "No Show": "bg-[#FDE8E8] text-[#9B1C1C]",
  Inprocess: "bg-[#FDF6B2] text-[#723B13]",
};
const FilteredList = ({ patientVisitList = [] }) => {
  const [selctedValue, setSelectedValue] = useState("");

  const navigate = useNavigate();

  const handleRoute = (visitId) => {
    // navigate("/doctor");
    navigate("/doctor/createPrescription", {
      state: { visitId: visitId },
    });
  };

  const { isPatientVisitLoading, getAllPatientVisit, params } =
    useGetAllVisit();

  useEffect(() => {
    getAllPatientVisit();
  }, [params, getAllPatientVisit]);

  return (
    <div className="w-full h-[78.3vh] overflow-y-scroll">
      <ToastContainer />
      <div className="border border-t-0 border-r-0 border-l-0">
        <div className="flex w-full items-center uppercase bg-[#F9FAFB] text-sm font-medium text-gray-800">
          <div className="w-[10%] ps-2 flex items-center py-3  border-[#B6B6B6] ">
            Token No.
          </div>
          <div className="w-[10%] flex items-center py-3  border-[#B6B6B6] ">
            Parchaa ID
          </div>
          <div className="w-[18%] py-3  items-center border-[#B6B6B6] ">
            Name
          </div>
          <div className="w-[7%] py-3  items-center border-[#B6B6B6] ">
            Gender
          </div>
          <div className="w-[5%] py-3  flex items-center border-[#B6B6B6] ">
            Age
          </div>
          <div className="w-[15%] py-3  flex items-center border-[#B6B6B6] ">
            Chief COMPlAINT
          </div>
          <div className="w-[20%] py-3  flex items-center border-[#B6B6B6] ">
            Tags
          </div>
          <div className="w-[10%] flex items-center border-[#B6B6B6]  py-3 ">
            visit Status
          </div>
          <div className="w-[5%] py-3 "></div>
        </div>
      </div>
      {isPatientVisitLoading ? (
        <ListLoader />
      ) : (
        <>
          {patientVisitList.length > 0 ? (
            (patientVisitList || []).map((item, index) => {
              const {
                name,
                chiefComplaint,
                gender,
                age,
                visitStatus,
                tokenNumber,
                tags,
                mrNo,
                visitId,
              } = item || {};
              return (
                <div
                  key={index}
                  onClick={() => handleRoute(visitId)}
                  className="flex  cursor-pointer border-b border-[#E7F4FF]"
                >
                  <div className="w-[10%] ps-2 items-center flex flex-shrink-0 flex-wrap py-3  border-[#B6B6B6] ">
                    {tokenNumber}
                  </div>
                  <div className="w-[10%] items-center flex flex-shrink-0 flex-wrap py-3  border-[#B6B6B6] ">
                    {mrNo}{" "}
                  </div>
                  <div className="w-[18%] items-center flex  flex-shrink-0 flex-wrap gap-1  py-3  border-[#B6B6B6] ">
                    {name}
                  </div>
                  <div className="w-[7%] items-center flex py-3  border-[#B6B6B6] ">
                    {gender}
                  </div>

                  <div className="w-[5%] items-center py-3  flex flex-wrap flex-shrink-0 border-[#B6B6B6] ">
                    {age}
                  </div>
                  <div className="w-[15%] items-center flex-wrap flex-shrink-0 flex py-3  border-[#B6B6B6] ">
                    {firstLetterCapital(chiefComplaint)}
                  </div>
                  <div className="w-[20%] items-center flex flex-wrap gap-1 py-3  border-[#B6B6B6] ">
                    {tags.map((tagName, index) => {
                      return (
                        <div key={index} className="">
                          {firstLetterCapital(tagName)}
                          {index === tags.length - 1 ? null : ","}
                        </div>
                      );
                    })}
                  </div>
                  <div className="w-[10%] flex flex-shrink-0 items-center py-3  border-[#B6B6B6] ">
                    <span
                      className={`${STATUS_COLOR_MAPPING[visitStatus]} px-2 py-1 rounded-lg`}
                    >
                      {startCase(visitStatus)}
                    </span>
                  </div>
                  <div className="w-[5%] flex justify-center items-center">
                    <button>
                      <FaEllipsisVertical />
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex p-2 text-red-600">Oops no results found !</div>
          )}
        </>
      )}
      {selctedValue === "cancel_appointment" ? (
        <CancellAppointment
          showModal={selctedValue === "cancel_appointment" ? true : false}
          onClose={() => setSelectedValue("")}
        />
      ) : null}
    </div>
  );
};

export default FilteredList;
