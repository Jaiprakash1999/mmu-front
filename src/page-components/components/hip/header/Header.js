import ParchaaLogo from "../../../../images/parchaa.svg";
import SecondaryButton from "../../../common-components/Buttons/SecondaryButton";
import ParchaaHip from "../../../../images/parchaaHip.svg";
import DatePicker from "../../../common-components/DatePicker";
import Bell from "../../../../images/bell.svg";
import { useDispatch, useSelector } from "react-redux";
import { setPatientVisitDate } from "../../../../redux-store/slice/patientVisitDate";
import { setMmuUnit } from "../../../../redux-store/slice/mmuUnitSlice";
import moment from "moment";
import { setGlobalSearch } from "../../../../redux-store/slice/globalSearchSlice";
import { FaLocationDot } from "react-icons/fa6";
import { fetchLocation } from "./fetchLocation";
import { useTranslation } from "react-i18next";
import { setActiveNavbarTab } from "../../../../redux-store/slice/activeNavbarSlice";
import { clearNotifications } from "../../../../redux-store/slice/notificationSlice";
import { setCurrentCoordinate } from "../../../../redux-store/slice/coordinateSlice";
import { useState } from "react";
import UserProfile from "../../user-profile/UserProfile";
import Select from "../../../common-components/Select";
import { formatArray } from "../../../utils/formateArray";
import { MMU_UNIT } from "../../../constants/Constant";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
const { REACT_APP_MMU_UNIT } = process.env || {};

const Header = () => {
  const dispatch = useDispatch();
  const [openProfile, setOpenProfile] = useState(false);
  const currentDate = useSelector((state) => state.patientVisitDate);
  const globalSearch = useSelector((state) => state.globalSearch);
  const unreadCount = useSelector((state) => state.allNotification.unreadCount);
  const mmuUnitName = useSelector((state) => state.mmuUnitName);

  const handleActiveNavbar = (value) => {
    dispatch(setActiveNavbarTab(value));
    dispatch(clearNotifications());
  };

  const { t } = useTranslation();
  const getLocation = (value) => {
    const { lat, lon } = value || {};
    dispatch(setGlobalSearch(value));
    dispatch(setCurrentCoordinate({ latitude: lat, longitude: lon }));
  };

  const handleDateChange = (e) => {
    const value = moment(e.target.value).format("yyyy-MM-DD");
    dispatch(setPatientVisitDate(value));
  };

  const onPreviousDate = () => {
    const newDate = moment(currentDate)
      .subtract(1, "days")
      .format("YYYY-MM-DD");
    dispatch(setPatientVisitDate(newDate));
  };

  const onNextDate = () => {
    const newDate = moment(currentDate).add(1, "days").format("YYYY-MM-DD");
    dispatch(setPatientVisitDate(newDate));
  };

  const handleMMUunitChange = (e) => {
    const { value } = e.target || {};
    dispatch(setMmuUnit(value));
  };

  return (
    <div className="fixed border-b w-full bg-white p-1">
      <div className="flex relative  mx-4 items-center">
        <div className="w-[4%]">
          <img src={ParchaaLogo} alt="parcha-logo" />
        </div>
        <div className="flex items-center w-[40%]">
          <div>
            <DatePicker
              onChange={handleDateChange}
              value={currentDate}
              onPreviousDate={onPreviousDate}
              onNextDate={onNextDate}
            />
          </div>
          <div className="ms-3">
            <SecondaryButton
              buttonName={t("Today")}
              onClick={() =>
                dispatch(
                  setPatientVisitDate(moment(new Date()).format("yyyy-MM-DD"))
                )
              }
            />
          </div>

          <div className="ms-3">
            <Select
              options={formatArray(MMU_UNIT)}
              onChange={handleMMUunitChange}
              defaultOption={{ label: mmuUnitName, value: mmuUnitName }}
              readOnly
              disabled={REACT_APP_MMU_UNIT === undefined ? false : true}
              required={false}
              upIcon={faAngleUp}
              openTopPosition="top-2"
              showIcon={REACT_APP_MMU_UNIT === undefined ? true : false}
              closeTopPosition="top-2"
              downIcon={faAngleDown}
              className="border w-full bg-[#F9FAFB] focus:border-[#2D2E33] text-sm text-gray-800 py-2.5 focus:outline-none rounded-lg placeholder:text-[#D1D5DB] px-3"
            />
          </div>
        </div>
        <div className="flex w-[50%]">
          <div className="w-full">
            <div className="flex items-center relative">
              <div className="absolute left-4">
                <FaLocationDot color="#6B7280" />
              </div>
              <input
                autoFocus
                type="text"
                readOnly
                value={globalSearch.display_name}
                placeholder={t("Fetch Location to update")}
                className="focus:outline-none border-r-0 rounded-r-none text-[#2D2E33] rounded-lg ps-10 pe-2 border placeholder:text-[#A2A3A7] border-[#D1D5DB] text-sm py-2 w-full focus:border-[#2D2E33]"
              />
              <button
                onClick={() => fetchLocation(getLocation)}
                className="text-[#2D2E33] active:bg-black focus:border-[#2D2E33] py-2 px-5 text-sm rounded-lg rounded-l-none border-[#D1D5DB] border"
              >
                {t("Fetch")}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end">
          <div className="mx-5">
            <button
              className="flex justify-center"
              onClick={() => handleActiveNavbar("message")}
            >
              <img src={Bell} alt="Bell" />
              {unreadCount > 0 ? (
                <span className="absolute top-3 right-11 bg-red-500 text-white rounded-full px-2 text-xs">
                  {unreadCount}
                </span>
              ) : null}
            </button>
          </div>
          <button
            className=" cursor-pointer"
            onClick={() => setOpenProfile((prev) => !prev)}
          >
            <img src={ParchaaHip} alt="ParchaaHip" />
          </button>
        </div>
        <UserProfile
          openProfile={openProfile}
          setOpenProfile={setOpenProfile}
        />
      </div>
    </div>
  );
};

export default Header;
