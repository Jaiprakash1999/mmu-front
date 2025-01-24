import React, { useState } from "react";
import PrimaryButton from "../../common-components/Buttons/PrimaryButton";
import useGetNotifications from "./hooks/useGetNotifications";
import ListLoader from "../../common-components/ListLoader";
import SelectedNotifications from "./SelectedNotifications";
import GenerateNotifications from "./GenerateNotifications";
import { ToastContainer } from "react-toastify";
import { formatDateTime, formatTime } from "../../utils/formatDateTime";
import { useTranslation } from "react-i18next";

const all_notifications = [
  {
    receivers: "JP",
    createdAt: "02-02-2022",
    subject: "Important Updates for All MMU Teams",
  },
  {
    receivers: "HR",
    createdAt: "03-05-2022",
    subject: "Annual Leave Policy Changes",
  },
  {
    receivers: "IT",
    createdAt: "01-15-2022",
    subject: "Scheduled Maintenance Notification",
  },
  {
    receivers: "Finance",
    createdAt: "04-10-2022",
    subject: "Quarterly Budget Review Meeting",
  },
  {
    receivers: "Sales",
    createdAt: "06-25-2022",
    subject: "New Sales Strategy Webinar",
  },
  {
    receivers: "Marketing",
    createdAt: "07-03-2022",
    subject: "Brand Campaign Launch Reminder",
  },
  {
    receivers: "R&D",
    createdAt: "08-12-2022",
    subject: "Innovation Workshop Invitation",
  },
  {
    receivers: "Customer Support",
    createdAt: "09-09-2022",
    subject: "Customer Satisfaction Survey Results",
  },
  {
    receivers: "Logistics",
    createdAt: "10-01-2022",
    subject: "Supply Chain Disruption Alert",
  },
  {
    receivers: "Legal",
    createdAt: "11-20-2022",
    subject: "Compliance Training Schedule",
  },
];

const Notifications = () => {
  const { isNotificationsLoading, notifications, getNotifications } =
    useGetNotifications();
  const { t } = useTranslation();
  const [selectedNotifications, setSelectedNotifications] = useState(null);
  const [selectedBroadCast, setSelectedBroadCast] = useState({});

  const selectedItem = (item) => {
    setSelectedBroadCast(item);
    setSelectedNotifications("selected_notifications");
  };

  return (
    <div className="text-primary text-sm">
      <ToastContainer />
      {selectedNotifications === null && (
        <div>
          <div className="flex justify-end">
            <PrimaryButton
              buttonName={t("Generate Notifications")}
              onClick={() => setSelectedNotifications("generate_notifications")}
            />
          </div>
          <div
            className="rounded text-sm"
            style={{ boxShadow: "0px 0px 4px rgba(0,0,0,0.3)" }}
          >
            <div className="bg-[#D8E3FF] mt-5 rounded rounded-b-none  grid grid-cols-3">
              <div className="border-r p-2 border-[#96B3FF]">
                {t("Receivers")}
              </div>
              <div className="border-r p-2 border-[#96B3FF]">
                {t("Subject")}
              </div>
              <div className=" p-2">{t("Date")}</div>
            </div>
            {isNotificationsLoading ? (
              <ListLoader />
            ) : (
              <div>
                {notifications.length > 0 ? (
                  notifications.map((item) => {
                    const { recivers, createdAt, subject } = item || {};
                    return (
                      <div
                        onClick={() => selectedItem(item)}
                        className="grid border-b last:border-b-0 grid-cols-3"
                      >
                        <div className="p-2 ">
                          {recivers === "ALL" && "MMU STAFF, MMU HEAD"}
                          {recivers === "MMUHEAD" && "MMU HEAD"}
                          {recivers === "MMUSTAFF" && "MMU STAFF"}
                        </div>
                        <div className="p-2">{subject}</div>
                        <div className=" p-2">
                          {formatDateTime(createdAt)} | {formatTime(createdAt)}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div>No Notification found !</div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {selectedNotifications === "selected_notifications" ? (
        <SelectedNotifications
          selectedNotifications={selectedNotifications}
          selectedBroadCast={selectedBroadCast}
          setSelectedNotifications={setSelectedNotifications}
        />
      ) : null}

      {selectedNotifications === "generate_notifications" ? (
        <GenerateNotifications
          setSelectedNotifications={setSelectedNotifications}
          getNotifications={getNotifications}
        />
      ) : null}
    </div>
  );
};

export default Notifications;
