import useGetMmuStaffList from "./hooks/useGetMmuStaffList";
import ListLoader from "../../../common-components/ListLoader";
import PrimaryButton from "../../../common-components/Buttons/PrimaryButton";
import { useDispatch } from "react-redux";
import { setActiveNavbarTab } from "../../../../redux-store/slice/activeNavbarSlice";
import useGetPatientListOfMMUhead from "./hooks/useGetPatientListOfMMUhead";
import { setSelectedUser } from "../../../../redux-store/slice/selectedUserSlice";

const MMUstaffList = ({ setActiveComponent }) => {
  const { mmuStaff, isMmuStaffLoading } = useGetMmuStaffList();
  const { getPatientList } = useGetPatientListOfMMUhead();
  const dispatch = useDispatch();

  const onPatientList = (userId) => {
    getPatientList(1);
    setActiveComponent("patient_list");
  };

  const onMessage = (user) => {
    dispatch(setSelectedUser(user));
    dispatch(setActiveNavbarTab("message"));
  };

  console.log(mmuStaff, "mu");

  return (
    <div className="p-5">
      <div className="border">
        <div className="grid border-b uppercase items-center grid-cols-6 bg-[#F9FAFB] text-[#6B7280]">
          <div className="border-r p-2 border-[#D7D7D7]">USER ID</div>
          <div className="border-r p-2 border-[#D7D7D7]">MMU Details</div>
          <div className="border-r p-2 border-[#D7D7D7]">MMU HEAD</div>
          <div className="border-r p-2 border-[#D7D7D7]">MOBILE NUMBER</div>
          <div className="border-r p-2 border-[#D7D7D7]">ACCESS LIST</div>
          <div className="p-2">COMMUNICATE</div>
        </div>
        <div>
          {isMmuStaffLoading ? (
            <ListLoader />
          ) : (
            mmuStaff.map((item, index) => {
              const { userId, mmuNo, mmuHead, mobileNumber } = item || {};
              return (
                <div
                  key={index}
                  className="grid hover:bg-[#F9FAFF] grid-cols-6 border-b last:border-b-0 items-center"
                >
                  <div className="p-2">{userId}</div>
                  <div className="p-2">{mmuNo}</div>
                  <div className="p-2">{mmuHead}</div>
                  <div className="p-2">{mobileNumber} </div>
                  <div className="p-2">
                    <PrimaryButton
                      buttonName="Patients List"
                      onClick={() => onPatientList(userId)}
                    />
                  </div>
                  <div className="p-2">
                    <PrimaryButton
                      buttonName="Message"
                      onClick={() => onMessage(item)}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default MMUstaffList;
