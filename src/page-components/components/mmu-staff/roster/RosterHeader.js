import ParchaaLogo from "../../../../images/parchaa.svg";
import ParchaaHip from "../../../../images/parchaaHip.svg";
import Bell from "../../../../images/bell.svg";
// import Profile from "./Profile";
import { useDispatch } from "react-redux";

import SearchInput from "../../../common-components/SearchInput";
import TertiaryButton from "../../../common-components/Buttons/TertiaryButton";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { setActiveNavbarTab } from "../../../../redux-store/slice/activeNavbarSlice";
import { clearNotifications } from "../../../../redux-store/slice/notificationSlice";

const RosterHeader = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  // const [openProfile, setOpenProfile] = useState(false);
  const unreadCount = useSelector((state) => state.allNotification.unreadCount);

  const handleActiveNavbar = (value) => {
    dispatch(setActiveNavbarTab(value));
    dispatch(clearNotifications());
  };

  return (
    <div className="fixed border-b w-full bg-white p-1">
      <div className="flex relative  justify-between mx-4 items-center">
        <div className="w-[4%] flex items-center">
          <img src={ParchaaLogo} alt="parcha-logo" />
          <div className="text-primary mx-5">{t("Roster")}</div>
        </div>

        <div className="w-[40%]">
          <SearchInput placeholder="Search users by Name and Role" />
        </div>
        <div className="flex items-center justify-end">
          <div className="w-full mx-3">
            <TertiaryButton buttonName="Export User Data CSV" />
          </div>

          <div className="me-5 w-[13%]">
            <button
              className="flex justify-center"
              onClick={() => handleActiveNavbar("message")}
            >
              <img src={Bell} alt="Bell" />
              {unreadCount > 0 ? (
                <span className="absolute top-3 right-10 bg-red-500 text-white rounded-full px-2 text-xs">
                  {unreadCount}
                </span>
              ) : null}
            </button>
          </div>
          <div className="flex w-[15%] items-center justify-end">
            <button className=" cursor-pointer">
              <img src={ParchaaHip} alt="ParchaaHip" />
            </button>
          </div>
        </div>
        {/* <Profile openProfile={openProfile} setOpenProfile={setOpenProfile} /> */}
      </div>
    </div>
  );
};

export default RosterHeader;
