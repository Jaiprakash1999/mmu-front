import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
const { REACT_APP_API_KEY } = process.env || {};

const useSendBroadCast = ({
  selectUser = {},
  notificationInfo = {},
  getNotifications = () => {},
  setSelectedNotifications = () => {},
}) => {
  const [isBroadCastLoading, setIsBroadCastLoading] = useState(false);
  const token = localStorage.getItem("authToken");

  const onSendBroadCast = async () => {
    setIsBroadCastLoading(true);
    try {
      await axios.post(
        `${REACT_APP_API_KEY}/api/v1/mmu/chat/broadcast`,
        {
          subject: notificationInfo.subject,
          message: notificationInfo.message,
          userType:
            selectUser.mmuHead && selectUser.mmuStaff
              ? null
              : selectUser.mmuHead
              ? "MMUHEAD"
              : selectUser.mmuStaff
              ? "MMUSTAFF"
              : null,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      toast.success("Message sent successfully !");
      getNotifications();
      setTimeout(() => {
        setSelectedNotifications(null);
      }, 1000);
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsBroadCastLoading(false);
    }
  };

  return { onSendBroadCast, isBroadCastLoading };
};

export default useSendBroadCast;
