import React, { useState } from "react";
import MMUstaffList from "./MMUstaffList";
import PatientListOfMMUhead from "./PatientListOfMMUhead";

const Roster = () => {
  const [activeComponent, setActiveComponent] = useState("staff");
  const SHOW_LIST = {
    staff: MMUstaffList,
    patient_list: PatientListOfMMUhead,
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
