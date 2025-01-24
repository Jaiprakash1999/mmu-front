import axios from "axios";
import { useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useSendBroadCast = ({ selectUser = {}, notificationInfo = {} }) => {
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
              ? "head"
              : selectUser.mmuStaff
              ? "staff"
              : null,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsBroadCastLoading(false);
    }
  };

  return { onSendBroadCast, isBroadCastLoading };
};

export default useSendBroadCast;
