import ParchaaLogo from "../../../images/parchaa.svg";
import ParchaaHip from "../../../images/parchaaHip.svg";

// import Profile from "./Profile";
import { useDispatch, useSelector } from "react-redux";

import { FaLocationDot } from "react-icons/fa6";

import { useTranslation } from "react-i18next";
import { setGlobalSearch } from "../../../redux-store/slice/globalSearchSlice";
import { fetchLocation } from "../hip/header/fetchLocation";

const SettingsHeader = () => {
  const dispatch = useDispatch();
  // const [openProfile, setOpenProfile] = useState(false);

  const globalSearch = useSelector((state) => state.globalSearch);
  const { t } = useTranslation();
  const getLocation = (value) => {
    dispatch(setGlobalSearch(value));
  };

  return (
    <div className="fixed border-b w-full bg-white p-1">
      <div className="flex relative  mx-4 items-center">
        <div className="w-[4%]">
          <img src={ParchaaLogo} alt="parcha-logo" />
        </div>
        <div className="flex w-[40%]"></div>
        <div className="flex w-[52%]">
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
        <div className="flex w-[4%] items-center justify-end">
          <button
            className=" cursor-pointer"
            // onClick={() => {
            //   setOpenProfile((prev) => !prev);
            // }}
          >
            <img src={ParchaaHip} alt="ParchaaHip" />
          </button>
        </div>
        {/* <Profile openProfile={openProfile} setOpenProfile={setOpenProfile} /> */}
      </div>
    </div>
  );
};

export default SettingsHeader;
