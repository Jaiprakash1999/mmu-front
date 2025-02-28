import React, { useState } from "react";
import MMUstaffList from "./MMUstaffList";
import PatientListOfMMUhead from "./PatientListOfMMUhead";
import useGetPatientListOfMMUhead from "./hooks/useGetPatientListOfMMUhead";

const Roster = () => {
  const [activeComponent, setActiveComponent] = useState("staff");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedHeadID, setSelectedHeadID] = useState(null);
  const { patientList, isPatientListLoading } = useGetPatientListOfMMUhead({
    currentPage,
    selectedHeadID,
  });
  const [selectedItem, setSelectedItem] = useState({});

  return (
    <div>
      {activeComponent === "staff" && (
        <MMUstaffList
          setActiveComponent={setActiveComponent}
          setSelectedHeadID={setSelectedHeadID}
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
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  );
};

export default Roster;
