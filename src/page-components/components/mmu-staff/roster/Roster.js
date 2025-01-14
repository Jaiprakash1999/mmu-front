import React, { useState } from "react";
import MMUstaffList from "./MMUstaffList";
import PatientListOfMMUhead from "./PatientListOfMMUhead";
import Communication from "../communication/Communication";

const Roster = () => {
  const [activeComponent, setActiveComponent] = useState("staff");
  const SHOW_LIST = {
    staff: MMUstaffList,
    patient_list: PatientListOfMMUhead,
    communication: Communication,
  };
  const ActiveComponent = SHOW_LIST[activeComponent];
  if (!ActiveComponent) {
    return null;
  }
  return (
    <div>
      <ActiveComponent setActiveComponent={setActiveComponent} />
    </div>
  );
};

export default Roster;
