import React, { useState } from "react";
import MMUstaffList from "./MMUstaffList";
import PatientListOfMMUhead from "./PatientListOfMMUhead";
import useGetPatientListOfMMUhead from "./hooks/useGetPatientListOfMMUhead";

const Roster = () => {
  const [activeComponent, setActiveComponent] = useState("staff");
  const { getPatientList, patientList, isPatientListLoading } =
    useGetPatientListOfMMUhead();
  const [selectedItem, setSelectedItem] = useState({});
  return (
    <div>
      {activeComponent === "staff" && (
        <MMUstaffList
          setActiveComponent={setActiveComponent}
          getPatientList={getPatientList}
          setSelectedItem={setSelectedItem}
        />
      )}
      {activeComponent === "patient_list" && (
        <PatientListOfMMUhead
          setActiveComponent={setActiveComponent}
          patientList={patientList}
          isPatientListLoading={isPatientListLoading}
          selectedItem={selectedItem}
          setSelectedItem={setSelectedItem}
        />
      )}
    </div>
  );
};

export default Roster;
