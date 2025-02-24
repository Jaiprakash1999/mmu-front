import axios from "axios";
import { useCallback, useEffect, useState } from "react";
const { REACT_APP_API_KEY } = process.env || {};

const useGetNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [isNotificationsLoading, setIsNotificationsLoading] = useState(false);

  const getNotifications = useCallback(async () => {
    setIsNotificationsLoading(true);
    try {
      const token = localStorage.getItem("authToken");
      const res = await axios.get(
        `${REACT_APP_API_KEY}/api/v1/mmu/chat/broadcast`,
        {
          params: {},
          headers: {
            Authorization: `Bearer ${token}`,
            "ngrok-skip-browser-warning": "hgs",
          },
        }
      );
      setNotifications(res.data?.reverse());
    } catch (error) {
      console.log(error, "error");
    } finally {
      setIsNotificationsLoading(false);
    }
  }, []);

  useEffect(() => {
    getNotifications();
  }, [getNotifications]);

  return {
    isNotificationsLoading,
    notifications,
    getNotifications,
  };
};

export default useGetNotifications;
