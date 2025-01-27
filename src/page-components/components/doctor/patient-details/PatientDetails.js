import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser, faVideo } from "@fortawesome/free-solid-svg-icons";
import "react-loading-skeleton/dist/skeleton.css";
// import MessageCaption from "../../../../images/message-caption.svg";
import { useSelector } from "react-redux";
import useGetPatientDetails from "../hooks/useGetPatientDetails";
import { startCase } from "../../../utils/startCase";
import Skeleton from "react-loading-skeleton";
import ActivePatientTab from "./ActivePatientTab";
import VitalIcon from "../../../../images/Vital.svg";
import { firstLetterCapital } from "../../../utils/firstLetterCapital";

const PatientDetails = ({
  activePatientDetailsTab = "",
  setActivePatientDetailsTab = () => {},
  wellnessData = [],
  isWellDataLoading,
}) => {
  const { isPatientDetailsLoading } = useGetPatientDetails();

  const patientData = useSelector((state) => state.patientDetails);

  const {
    tokenNumber,
    age,
    bloodGroup,
    gender,
    name,
    patientId,
    chiefComplaint = [],
    thumbnail,
  } = patientData || {};

  const lastWellnessData = wellnessData?.[0] || {};

  console.log(wellnessData, "wel");

  const {
    bloodPressure,
    heartRateInBpm,
    heightInCm,
    lungs,
    pulseRateInBpm,
    respiratoryRateInBpm,
    spo2InPercent,
    tempratureInCelcius,
    weightInKg,
  } = lastWellnessData;

  const onVideoMeet = (e) => {
    e.preventDefault();
    window.open("https://meet.google.com/landing?hs=197&authuser=0", "_blank");
  };

  return (
    <div
      className="mt-4 px-6 pt-4 w-full bg-white"
      style={{ boxShadow: "0px 0px 4px rgba(0, 0, 0, 0.1)" }}
    >
      <div className="flex items-center">
        <div className="flex">
          <div className="mx-4">
            {thumbnail === undefined ? (
              <FontAwesomeIcon icon={faCircleUser} size="7x" color="#999999" />
            ) : (
              <img
                src={`data:image/jpeg;base64,${thumbnail}`}
                alt="thumbnail"
                className=" rounded-full w-28 h-28 object-cover"
              />
            )}
          </div>
          <div className="ms-6">
            <div className="font-medium text-xl pb-4 text-[#2D2E33]">
              {isPatientDetailsLoading ? <Skeleton /> : name}
            </div>
            <div className="flex mb-1 gap-2">
              <span className="text-sm  flex flex-shrink-0 text-[#5E6066]">
                Patient ID :
              </span>
              <span className="text-sm text-[#2D2E33]">
                {isPatientDetailsLoading ? <Skeleton width={30} /> : patientId}
              </span>
            </div>
            <div className="flex mb-1 gap-2">
              <span className="text-sm  flex flex-shrink-0 text-[#5E6066]">
                Chief Complaint :
              </span>
              <span className="text-sm text-[#2D2E33]">
                {isPatientDetailsLoading ? (
                  <Skeleton width={30} />
                ) : (
                  <div className="items-center flex  border-[#B6B6B6] ">
                    {chiefComplaint.map((item, index) => {
                      return (
                        <div key={index} className="me-1">
                          {firstLetterCapital(item)}
                          {index === chiefComplaint.length - 1 ? null : ","}
                        </div>
                      );
                    })}
                  </div>
                )}
              </span>
            </div>
            <div className="flex mb-1 gap-2">
              <span className="text-sm flex  flex-shrink-0  text-[#5E6066]">
                Token Number :
              </span>
              <span className="text-sm flex  flex-shrink-0 text-[#2D2E33]">
                {isPatientDetailsLoading ? (
                  <Skeleton width={50} />
                ) : (
                  tokenNumber || "-"
                )}
              </span>
            </div>
          </div>
        </div>

        <div className="mx-5">
          <div className="flex gap-3 pb-2 item-center">
            <button
              onClick={onVideoMeet}
              className="bg-[#EDEBFE] w-fit h-fit py-1 px-2.5 rounded-lg"
            >
              <FontAwesomeIcon icon={faVideo} color="#9061F9" />
            </button>
            {/* <div className="bg-[#E1EFFE] w-fit h-fit py-1 px-2 rounded-lg">
              <img src={MessageCaption} alt="MessageCaption" />
            </div> */}
          </div>
          <div className="flex mb-1 gap-2">
            <span className="text-sm   text-[#5E6066]">Age:</span>
            <span className="text-sm flex gap-1 text-[#2D2E33]">
              {isPatientDetailsLoading ? <Skeleton width={20} /> : age} Years
              Old
            </span>
          </div>
          <div className="flex mb-1 gap-2">
            <span className="text-sm   text-[#5E6066]">Sex:</span>
            <span className="text-sm text-[#2D2E33]">
              {isPatientDetailsLoading ? (
                <Skeleton width={50} />
              ) : (
                startCase(gender)
              )}
            </span>
          </div>
          <div className="flex mb-1 gap-2">
            <span className="text-sm flex flex-shrink-0  text-[#5E6066]">
              Blood Group:
            </span>
            <span className="text-sm text-[#2D2E33]">
              {isPatientDetailsLoading ? (
                <Skeleton width={40} />
              ) : (
                bloodGroup || "-"
              )}
            </span>
          </div>
        </div>
        <div className="w-1/2">
          <div className="flex gap-1 pb-4 items-center">
            <h1 className="text-[#2D2E33] text-sm font-medium">
              Current Vital
            </h1>
            <img src={VitalIcon} alt="vital" />
          </div>
          <div className="grid gap-2 grid-cols-3">
            <div>
              <div className="grid grid-cols-2 mb-1 items-center gap-2">
                <span className="text-sm   text-[#5E6066]">Temperature:</span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-primary  text-center">
                  {isWellDataLoading ? (
                    <Skeleton width={50} />
                  ) : (
                    tempratureInCelcius || "--"
                  )}
                  <span> C</span>
                </span>
              </div>

              <div className="grid grid-cols-2 mb-1 gap-2">
                <span className="text-sm   text-[#5E6066]">
                  Blood Pressure:
                </span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-primary  text-center">
                  {isWellDataLoading ? (
                    <Skeleton width={50} />
                  ) : (
                    bloodPressure || "--"
                  )}
                  <span> mmHg</span>
                </span>
              </div>
              <div className="grid grid-cols-2 mb-1 gap-2">
                <span className="text-sm   text-[#5E6066]">Lungs:</span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-primary  text-center">
                  {isWellDataLoading ? <Skeleton width={50} /> : lungs || "--"}
                </span>
              </div>
            </div>
            <div>
              <div className="grid grid-cols-2 mb-1 gap-2">
                <span className="text-sm   text-[#5E6066]">Weight:</span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-primary  text-center">
                  {isWellDataLoading ? (
                    <Skeleton width={50} />
                  ) : (
                    weightInKg || "--"
                  )}
                  <span> Kg</span>
                </span>
              </div>
              <div className="grid grid-cols-2 mb-1 gap-2">
                <span className="text-sm   text-[#5E6066]">SPO2:</span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-primary  text-center">
                  {isWellDataLoading ? (
                    <Skeleton width={50} />
                  ) : (
                    spo2InPercent || "--"
                  )}
                  <span> %</span>
                </span>
              </div>
              <div className="grid grid-cols-2 mb-1 gap-2">
                <span className="text-sm   text-[#5E6066]">Height:</span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-primary  text-center">
                  {isWellDataLoading ? (
                    <Skeleton width={50} />
                  ) : (
                    heightInCm || "--"
                  )}
                  <span> cm</span>
                </span>
              </div>
            </div>
            <div>
              <div className="grid grid-cols-2 mb-1">
                <span className="text-sm   text-[#5E6066]">
                  Respiratory Rate:
                </span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-center text-primary">
                  {isWellDataLoading ? (
                    <Skeleton width={50} />
                  ) : (
                    respiratoryRateInBpm || "--"
                  )}
                  <span> bpm</span>
                </span>
              </div>
              <div className="grid grid-cols-2 mb-1 gap-2">
                <span className="text-sm   text-[#5E6066]">Heart Rate:</span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-primary  text-center">
                  {isWellDataLoading ? (
                    <Skeleton width={50} />
                  ) : (
                    heartRateInBpm || "--"
                  )}
                  <span> bpm</span>
                </span>
              </div>
              <div className="grid grid-cols-2 mb-1 gap-2">
                <span className="text-sm   text-[#5E6066]">Pulse Rate:</span>
                <span className="text-sm bg-[#EBFAFF] rounded-sm text-primary  text-center">
                  {isWellDataLoading ? (
                    <Skeleton width={50} />
                  ) : (
                    pulseRateInBpm || "--"
                  )}
                  <span> bpm</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ActivePatientTab
        setActivePatientDetailsTab={setActivePatientDetailsTab}
        activePatientDetailsTab={activePatientDetailsTab}
      />
    </div>
  );
};

export default PatientDetails;
