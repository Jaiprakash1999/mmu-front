import React from "react";
import { useTranslation } from "react-i18next";

const PatientStats = ({ visitKPIdata = {}, isVisitKPIloading = false }) => {
  const {
    noOfPregnantWomans = 0,
    noOfHighRiskPregnancy = 0,
    anc = {},
    noOfEdd = 0,
    pnc = {},
    highRiskInfant = 0,
    childFlaggedForVaccination = 0,
  } = visitKPIdata || {};

  const {
    noOfThirdMonthVisits = 0,
    noOfSixthMonthVisits = 0,
    noOfEightMonthVisits = 0,
    noOfNinthMonthVisits = 0,
  } = anc || {};

  const {
    noOfThirdVisit = 0,
    noOfSeventhVisit = 0,
    noOfFourteenVisit = 0,
    noOfTwentyOneVisit = 0,
    noOfTwentyEightVisit = 0,
    noOfFortyTwoVisit = 0,
  } = pnc || {};

  const { t } = useTranslation();
  return (
    <div>
      <div className="grid grid-cols-3 gap-4">
        <div
          className="flex p-5 flex-shrink-0 flex-col text-center justify-center items-center"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div className="">{t("Number of Registered Pregnant Women")}</div>
          <div className="text-[#6C8BFC] font-semibold text-lg mt-3">
            {noOfPregnantWomans}
          </div>
        </div>
        <div
          className="flex p-5 flex-shrink-0 flex-col text-center  justify-center items-center"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div>{t("Number of High Risk Pregnancy")}</div>
          <div className="text-[#6C8BFC] font-semibold text-lg mt-3">
            {noOfHighRiskPregnancy}
          </div>
        </div>
        <div
          className="flex p-5 flex-shrink-0 flex-col text-center justify-center items-center"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div>{t("Number of Estimated Date of Deliveries")}</div>
          <div className="text-[#6C8BFC] font-semibold text-lg mt-3">
            {noOfEdd}
          </div>
        </div>
      </div>

      <div
        style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        className="mt-5 text-center p-5"
      >
        <div className="flex justify-center border-b pb-2 items-center">
          {t("Incoming ANC Checkups")}
        </div>
        <div className="grid grid-cols-4 mt-4 text-sm font-light">
          <div className="">
            <div>{t("3rd month Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold  text-lg">
              {noOfThirdMonthVisits}
            </div>
          </div>
          <div>
            <div>{t("6th month Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold   text-lg">
              {noOfSixthMonthVisits}
            </div>
          </div>
          <div>
            <div>{t("8th month Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold   text-lg">
              {noOfEightMonthVisits}
            </div>
          </div>
          <div>
            <div>{t("9th month Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold  text-lg">
              {noOfNinthMonthVisits}
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 mt-5 w-full gap-4">
        <div
          className="flex p-5 flex-shrink-0 flex-col text-center justify-center items-center"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div>{t("Number of High Risk Infants")}</div>
          <div className="text-[#6C8BFC] font-semibold text-lg mt-3">
            {highRiskInfant}
          </div>
        </div>
        <div
          className="flex p-5 flex-shrink-0 flex-col text-center justify-center items-center"
          style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        >
          <div>{t("Number of children flagged for vaccination")}</div>
          <div className="text-[#6C8BFC] font-semibold text-lg mt-3">
            {childFlaggedForVaccination}
          </div>
        </div>
      </div>
      <div
        style={{ boxShadow: "0px 0px 5px rgba(0,0,0,0.2)" }}
        className="mt-5 text-center p-5"
      >
        <div className="flex justify-center border-b pb-2 items-center">
          {t("PNC & HBNC Visits ")}
        </div>
        <div className="grid grid-cols-6 mt-4 text-sm font-light">
          {/* <div className="">
            <div>{t("0 Day Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold  text-lg">
              {0}
            </div>
          </div> */}
          <div>
            <div>{t("3rd Day Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold   text-lg">
              {noOfThirdVisit}
            </div>
          </div>
          <div>
            <div>{t("7th Day Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold   text-lg">
              {noOfSeventhVisit}
            </div>
          </div>
          <div>
            <div>{t("14th Day Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold  text-lg">
              {noOfFourteenVisit}
            </div>
          </div>
          <div>
            <div>{t("21st Day Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold  text-lg">
              {noOfTwentyOneVisit}
            </div>
          </div>
          <div>
            <div>{t("28th Day Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold  text-lg">
              {noOfTwentyEightVisit}
            </div>
          </div>
          <div>
            <div>{t("42nd Day Visit")}</div>
            <div className="text-[#6C8BFC] text-center font-semibold  text-lg">
              {noOfFortyTwoVisit}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientStats;
