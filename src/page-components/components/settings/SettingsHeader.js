import ParchaaLogo from "../../../images/parchaa.svg";
import ParchaaHip from "../../../images/parchaaHip.svg";

// import Profile from "./Profile";
// import { useDispatch } from "react-redux";

// import { FaLocationDot } from "react-icons/fa6";

// import { useTranslation } from "react-i18next";
// import { setGlobalSearch } from "../../../redux-store/slice/globalSearchSlice";
// import { fetchLocation } from "../hip/header/fetchLocation";

const SettingsHeader = () => {
  // const dispatch = useDispatch();
  // const [openProfile, setOpenProfile] = useState(false);

  // const globalSearch = useSelector((state) => state.globalSearch);
  // const { t } = useTranslation();
  // const getLocation = (value) => {
  //   dispatch(setGlobalSearch(value));
  // };

  return (
    <div className="fixed border-b w-full bg-white p-1">
      <div className="flex relative  mx-4 items-center">
        <div className="w-[4%]">
          <img src={ParchaaLogo} alt="parcha-logo" />
        </div>
        <div className="flex w-[40%]"></div>
        <div className="flex w-[52%]"></div>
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
