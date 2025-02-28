import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUserGroup,
  faLocationDot,
  faGear,
} from "@fortawesome/free-solid-svg-icons";
import Tooltip from "../../common-components/Tooltip";
import { useDispatch, useSelector } from "react-redux";
import { setActiveNavbarTab } from "../../../redux-store/slice/activeNavbarSlice";
import { BsChatDotsFill } from "react-icons/bs";
import { RxDashboard } from "react-icons/rx";
import { TiDocumentText } from "react-icons/ti";
import { useTranslation } from "react-i18next";
import { FaHospitalUser, FaUserSecret } from "react-icons/fa6";

const Navbar = () => {
  const activeNavbar = useSelector((state) => state.activeNavbar);
  const activeDrawer = useSelector((state) => state.dashboardDrawer);
  const dispatch = useDispatch();
  const handleActiveNavbar = (value) => {
    dispatch(setActiveNavbarTab(value));
  };

  const { t } = useTranslation();
  const userDetails = JSON.parse(sessionStorage.getItem("userDetails"));
  const { userType } = userDetails || {};

  return (
    <div>
      {activeDrawer.userDrawer ||
      activeDrawer.checkInDrawer ||
      activeNavbar !== "home" ? (
        <ul>
          <li
            onClick={() => handleActiveNavbar("home")}
            className={`m-3 p-2 flex items-center justify-center rounded-lg ${
              activeNavbar === "home" ? "bg-[#E1EFFE] text-[#4C6AF7]" : ""
            }`}
          >
            <Tooltip content={t("Home")} placement="left">
              <FontAwesomeIcon
                icon={faHouse}
                color={activeNavbar === "home" ? "#1A56DB" : "#6B7280"}
              />
            </Tooltip>
          </li>
          {userType === "ADMIN" && (
            <li
              onClick={() => handleActiveNavbar("roster")}
              className={`m-3 p-2 items-center flex justify-center rounded-lg ${
                activeNavbar === "roster" ? "bg-[#E1EFFE]" : ""
              }`}
            >
              <Tooltip content={t("Roster")} placement="left">
                <FontAwesomeIcon
                  icon={faUserGroup}
                  color={activeNavbar === "roster" ? "#1A56DB" : "#6B7280"}
                />
              </Tooltip>
            </li>
          )}
          <li
            onClick={() => handleActiveNavbar("mainDashboard")}
            className={`m-3 pe-2 ps-3 py-2 flex items-center rounded-lg ${
              activeNavbar === "mainDashboard"
                ? "bg-[#E1EFFE] text-[#4C6AF7]"
                : "text-[#6B7280]"
            }`}
          >
            <Tooltip
              content={t("Main Dashboard")}
              placement="left"
              width="w-40"
            >
              <RxDashboard
                className="w-5 h-5 me-3"
                color={activeNavbar === "mainDashboard" ? "#1A56DB" : "#6B7280"}
              />
            </Tooltip>
          </li>
          <li
            onClick={() => handleActiveNavbar("location")}
            className={`m-3 p-2 flex items-center justify-center rounded-lg ${
              activeNavbar === "location" ? "bg-[#E1EFFE]" : ""
            }`}
          >
            <Tooltip
              content={t("Geo-Visit Analytics")}
              placement="left"
              width="w-40"
            >
              <FontAwesomeIcon
                icon={faLocationDot}
                color={activeNavbar === "location" ? "#1A56DB" : "#6B7280"}
              />
            </Tooltip>
          </li>
          <li
            onClick={() => handleActiveNavbar("message")}
            className={`m-3 p-2 items-center flex justify-center rounded-lg ${
              activeNavbar === "message" ? "bg-[#E1EFFE]" : ""
            }`}
          >
            <Tooltip content={t("Communication")} placement="left">
              <BsChatDotsFill
                color={activeNavbar === "message" ? "#1A56DB" : "#6B7280"}
              />
            </Tooltip>
          </li>
          <li
            onClick={() => handleActiveNavbar("medical_handouts")}
            className={`m-3 p-2 items-center flex justify-center rounded-lg ${
              activeNavbar === "medical_handouts" ? "bg-[#E1EFFE]" : ""
            }`}
          >
            <Tooltip
              content={t("Medical Handouts")}
              placement="left"
              width="w-28"
            >
              <TiDocumentText
                color={
                  activeNavbar === "medical_handouts" ? "#1A56DB" : "#6B7280"
                }
              />
            </Tooltip>
          </li>
          <li
            onClick={() => handleActiveNavbar("patient_list")}
            className={`m-3 p-2 items-center flex justify-center rounded-lg ${
              activeNavbar === "patient_list" ? "bg-[#E1EFFE]" : ""
            }`}
          >
            <Tooltip content={t("Patient List")} placement="left" width="w-20">
              <FaHospitalUser
                color={activeNavbar === "patient_list" ? "#1A56DB" : "#6B7280"}
              />
            </Tooltip>
          </li>
          {userType === "ADMIN" && (
            <li
              onClick={() => handleActiveNavbar("user_management")}
              className={`m-3 p-2 items-center flex justify-center rounded-lg ${
                activeNavbar === "user_management" ? "bg-[#E1EFFE]" : ""
              }`}
            >
              <Tooltip
                content={t("User Management")}
                placement="left"
                width="w-28"
              >
                <FaUserSecret
                  color={
                    activeNavbar === "user_management" ? "#1A56DB" : "#6B7280"
                  }
                />
              </Tooltip>
            </li>
          )}
          <li
            onClick={() => handleActiveNavbar("setting")}
            className={`m-3 p-2 items-center flex justify-center rounded-lg ${
              activeNavbar === "setting" ? "bg-[#E1EFFE]" : ""
            }`}
          >
            <Tooltip content={t("Settings")} placement="left">
              <FontAwesomeIcon
                icon={faGear}
                color={activeNavbar === "setting" ? "#1A56DB" : "#6B7280"}
              />
            </Tooltip>
          </li>
        </ul>
      ) : (
        <ul>
          <li
            onClick={() => handleActiveNavbar("home")}
            className={`m-3 py-2 pe-2 ps-3 items-center rounded-lg  ${
              activeNavbar === "home"
                ? "bg-[#E1EFFE] text-[#4C6AF7]"
                : "text-[#6B7280]"
            }`}
          >
            <FontAwesomeIcon
              className="h-5 w-5 me-2 mx-auto"
              icon={faHouse}
              color={activeNavbar === "home" ? "#1A56DB" : "#6B7280"}
            />
            {t("Home")}
          </li>
          {userType === "ADMIN" && (
            <li
              onClick={() => handleActiveNavbar("roster")}
              className={`m-3 pe-2 ps-3 py-2 items-center rounded-lg ${
                activeNavbar === "roster"
                  ? "bg-[#E1EFFE] text-[#4C6AF7]"
                  : "text-[#6B7280]"
              }`}
            >
              <FontAwesomeIcon
                className="h-5 w-5  me-2"
                icon={faUserGroup}
                color={activeNavbar === "roster" ? "#1A56DB" : "#6B7280"}
              />
              {t("Roster")}
            </li>
          )}
          <li
            onClick={() => handleActiveNavbar("mainDashboard")}
            className={`m-3 pe-2 ps-3 py-2 flex items-center rounded-lg ${
              activeNavbar === "mainDashboard"
                ? "bg-[#E1EFFE] text-[#4C6AF7]"
                : "text-[#6B7280]"
            }`}
          >
            <RxDashboard
              className="w-5 h-5 me-3"
              color={activeNavbar === "mainDashboard" ? "#1A56DB" : "#6B7280"}
            />
            {t("Main Dashboard")}
          </li>
          <li
            onClick={() => handleActiveNavbar("location")}
            className={`m-3 pe-2 ps-3 py-2 items-center rounded-lg ${
              activeNavbar === "location"
                ? "bg-[#E1EFFE] text-[#4C6AF7]"
                : "text-[#6B7280]"
            }`}
          >
            <FontAwesomeIcon
              className="h-5 w-5 me-2 mx-auto"
              icon={faLocationDot}
              color={activeNavbar === "location" ? "#1A56DB" : "#6B7280"}
            />
            {t("Geo-Visit Analytics")}
          </li>
          <li
            onClick={() => handleActiveNavbar("message")}
            className={`m-3 pe-2 ps-3 py-2 flex items-center rounded-lg ${
              activeNavbar === "message"
                ? "bg-[#E1EFFE] text-[#4C6AF7]"
                : "text-[#6B7280]"
            }`}
          >
            <BsChatDotsFill
              className="w-5 h-5 me-3"
              color={activeNavbar === "message" ? "#1A56DB" : "#6B7280"}
            />
            {t("Communication")}
          </li>

          <li
            onClick={() => handleActiveNavbar("medical_handouts")}
            className={`m-3 pe-2 ps-3 py-2 flex items-center rounded-lg ${
              activeNavbar === "medical_handouts"
                ? "bg-[#E1EFFE] text-[#4C6AF7]"
                : "text-[#6B7280]"
            }`}
          >
            <TiDocumentText
              className="w-5 h-5 me-3"
              color={
                activeNavbar === "medical_handouts" ? "#1A56DB" : "#6B7280"
              }
            />
            {t("Medical Handouts")}
          </li>

          <li
            onClick={() => handleActiveNavbar("patient_list")}
            className={`m-3 pe-2 ps-3 py-2 flex items-center rounded-lg ${
              activeNavbar === "patient_list"
                ? "bg-[#E1EFFE] text-[#4C6AF7]"
                : "text-[#6B7280]"
            }`}
          >
            <FaHospitalUser
              className="w-5 h-5 me-3"
              color={activeNavbar === "patient_list" ? "#1A56DB" : "#6B7280"}
            />
            {t("Patient List")}
          </li>
          {userType === "ADMIN" && (
            <li
              onClick={() => handleActiveNavbar("user_management")}
              className={`m-3 pe-2 ps-3 py-2 flex items-center rounded-lg ${
                activeNavbar === "user_management"
                  ? "bg-[#E1EFFE] text-[#4C6AF7]"
                  : "text-[#6B7280]"
              }`}
            >
              <FaUserSecret
                className="w-5 h-5 me-3"
                color={
                  activeNavbar === "user_management" ? "#1A56DB" : "#6B7280"
                }
              />
              {t("User Management")}
            </li>
          )}
          <li
            onClick={() => handleActiveNavbar("setting")}
            className={`m-3 pe-2 ps-3 py-2 flex items-center rounded-lg ${
              activeNavbar === "setting"
                ? "bg-[#E1EFFE] text-[#4C6AF7]"
                : "text-[#6B7280]"
            }`}
          >
            <FontAwesomeIcon
              icon={faGear}
              className="w-5 h-5 me-3"
              color={activeNavbar === "setting" ? "#1A56DB" : "#6B7280"}
            />
            {t("Settings")}
          </li>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
