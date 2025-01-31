import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import LandingPage from "./page-components/components/landing-page/LandingPage";
import Welcome from "./page-components/components/welcome/Welcome";
import Doctor from "./page-components/components/doctor/Doctor";
import CreatePrescription from "./page-components/components/doctor/create-prescription/CreatePrescription";
import TemplatePreview from "./page-components/components/doctor/create-prescription/TemplatePreview";
import MyAccount from "./page-components/components/hip/my-account/MyAccount";
import Settings from "./page-components/components/hip/settings/Settings";
import { getSocket, initializeSocket } from "./page-components/utils/socket";
import { addNotification } from "./redux-store/slice/notificationSlice";
import { useDispatch } from "react-redux";

const Routing = () => {
  const token = localStorage.getItem("authToken");
  const dispatch = useDispatch();

  useEffect(() => {
    if (token) {
      initializeSocket(token); // Ensure socket initializes if not already
    }

    const socket = getSocket();
    if (socket) {
      socket.on("notification", (notification) => {
        console.log("New notification received:", notification);
        dispatch(addNotification(notification));
      });

      return () => {
        socket.off("notification");
      };
    }
  }, [token, dispatch]);

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/doctor" element={<Doctor />} />
          <Route path="/welcome" element={<Welcome />} />

          <Route
            path="/doctor/createPrescription"
            element={<CreatePrescription />}
          />
          <Route path="/templatePreview" element={<TemplatePreview />} />
          <Route path="/myAccount" element={<MyAccount />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default Routing;
