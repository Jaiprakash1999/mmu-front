import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import file from "../../../../../../images/file.svg";
import React, { useState } from "react";
import useGetSelectedPrescriptionRecord from "../hooks/useGetSelectedPrescriptionRecord";
import SelectedPrescription from "./SelectedPrescription";

const PrescriptionRecord = ({
  Prescription = [],
  handleCheckBoxChange = () => {},
  careContextsId,
  selectedItem,
  setSelectedItem,
}) => {
  const [isSelectedRecord, setIsSelectedRecord] = useState(false);
  const {
    selectedPrescriptionData,
    getSelectedPrescription,
    isPrescriptionLoading,
  } = useGetSelectedPrescriptionRecord({ setIsSelectedRecord });
  const [slectedName, setSelectedName] = useState(null);

  return (
    <div className="">
      <div>
        {Prescription?.map((pres, index) => {
          const { id, chiefComplaint, createdBy } = pres || {};
          return (
            <div
              className="py-4 ms-4 grid grid-cols-5 items-center border-b"
              key={id}
            >
              <div>Prescription</div>
              <div>{index + 1}</div>
              <div>{chiefComplaint}</div>
              <div>{createdBy}</div>
              <div>jp</div>
            </div>
          );
        })}
      </div>

      {isSelectedRecord ? (
        <SelectedPrescription
          isSelectedRecord={isSelectedRecord}
          setIsSelectedRecord={setIsSelectedRecord}
          selectedPrescriptionData={selectedPrescriptionData}
          slectedName={slectedName}
        />
      ) : null}
    </div>
  );
};

export default PrescriptionRecord;
