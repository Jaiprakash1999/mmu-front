import ParchaaLogo from "../../../../images/parchaa.svg";
import ParchaaHip from "../../../../images/parchaaHip.svg";
// import Profile from "./Profile";
// import { useDispatch } from "react-redux";

import SearchInput from "../../../common-components/SearchInput";
import TertiaryButton from "../../../common-components/Buttons/TertiaryButton";
import { useTranslation } from "react-i18next";

const RosterHeader = () => {
  const { t } = useTranslation();
  // const dispatch = useDispatch();
  // const [openProfile, setOpenProfile] = useState(false);

  return (
    <div className="fixed border-b w-full bg-white p-1">
      <div className="flex relative  justify-between mx-4 items-center">
        <div className="flex items-center">
          <img src={ParchaaLogo} alt="parcha-logo" />
          <div className="text-primary mx-5">{t("Roster")}</div>
        </div>

        <div className="w-[40%]">
          <SearchInput placeholder="Search users by Name, Email and Role" />
        </div>
        <div className="flex items-center justify-end">
          <div className="w-full mx-3">
            <TertiaryButton buttonName="Export User Data CSV" />
          </div>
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

export default RosterHeader;
