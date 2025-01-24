import React from "react";
import backArrow from "../../../images/back_arrow.svg";

const SelectedNotifications = ({
  selectedNotifications,
  setSelectedNotifications,
}) => {
  return (
    <div
      className="p-5 text-sm h-[90vh]"
      style={{ boxShadow: "0px 0px 3px rgba(0,0,0,0.3)" }}
    >
      <div className="grid grid-cols-2">
        <button onClick={() => setSelectedNotifications(null)}>
          <img src={backArrow} alt="backArrow" />
        </button>
        <div>Subject</div>
      </div>
      <div className="my-5">
        Dear MMU Staff, This is a reminder to be prepared for the upcoming
        patient visits and ensure smooth coordination during the consultations.
        Your readiness is crucial to managing cases effectively and providing
        the necessary care and support. We have attached a list of patients for
        this visit. Kindly review the details and take the required steps to
        facilitate their consultations with the assigned doctors. For any
        questions or assistance, please do not hesitate to reach out. Thank you
      </div>
    </div>
  );
};

export default SelectedNotifications;
