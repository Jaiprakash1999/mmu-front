import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUserGroup,
  faLocationDot,
} from "@fortawesome/free-solid-svg-icons";
import Tooltip from "../../common-components/Tooltip";
import { useDispatch, useSelector } from "react-redux";
import { setActiveNavbarTab } from "../../../redux-store/slice/activeNavbarSlice";
import { BsChatDotsFill } from "react-icons/bs";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const activeNavbar = useSelector((state) => state.activeNavbar);
  const activeDrawer = useSelector((state) => state.dashboardDrawer);
  const dispatch = useDispatch();
  const handleActiveNavbar = (value) => {
    dispatch(setActiveNavbarTab(value));
  };

  const { t, i18n } = useTranslation();

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
  };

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
            <Tooltip content="Home" placement="left">
              <FontAwesomeIcon
                icon={faHouse}
                color={activeNavbar === "home" ? "#1A56DB" : "#6B7280"}
              />
            </Tooltip>
          </li>
          <li
            onClick={() => handleActiveNavbar("roster")}
            className={`m-3 p-2 items-center flex justify-center rounded-lg ${
              activeNavbar === "roster" ? "bg-[#E1EFFE]" : ""
            }`}
          >
            <Tooltip content="Roster" placement="left">
              <FontAwesomeIcon
                icon={faUserGroup}
                color={activeNavbar === "roster" ? "#1A56DB" : "#6B7280"}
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
              content="Geo-Visit Analytics"
              placement="left"
              width="w-32"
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
            <Tooltip content="Communication" placement="left">
              <BsChatDotsFill
                color={activeNavbar === "message" ? "#1A56DB" : "#6B7280"}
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
          <div className="flex gap-4">
            <button
              className="border p-2 m-2"
              onClick={() => changeLanguage("en")}
            >
              English
            </button>
            <button
              className="border m-2 p-2"
              onClick={() => changeLanguage("te")}
            >
              తెలుగు
            </button>
          </div>
        </ul>
      )}
    </div>
  );
};

export default Navbar;
