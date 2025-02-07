import React, { useState } from "react";

const GeneralExaminationTable = ({ examinations, handleExamChange, existingExamsCount=0 }) => {
  const addRow = () => {
    handleExamChange(examinations.length, "new", {
      generalExamination: {
        date: "",
        weightInGrams: null,
        temperatureInCelsius: null,
        urineOutput: null,
        stoolPattern: "",
        eyesCondition: "",
        skinCondition: "",
        skinfoldCondition: [],
        yellowEyes: null,
        yellowSkin: null,
        umbilicalCordBleed: null,
        cleanThreadUsed: null,
      },
      sepsisMarkers: {
        allLimbsLimp: null,
        feedingCondition: "",
        cryCondition: "",
        abdomenCondition: "",
        coldToTouch: null,
        chestIndrawing: null,
        pusOnUmbilicus: null,
        respiratoryRate: null,
        bcgVaccination: null,
        hepatitisBVaccination: null,
        opvVaccination: null,
        referredToHigherCentre: null,
        referralReason: "",
      },
    });
  };

  const handleSkinFoldChange = (index, value, checked) => {
    const currentValues = [...(examinations[index].generalExamination.skinfoldCondition || [])];
    let newValues;
    
    if (checked) {
      newValues = [...currentValues, value];
    } else {
      newValues = currentValues.filter(item => item !== value);
    }
    
    // Update the path to include generalExamination
    handleExamChange(index, "generalExamination.skinfoldCondition", newValues);
  };
  return (
    <div className="py-4">
      <h2 className="text-lg font-semibold mb-4">General Examination</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Date
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Weight of the baby (gms)
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Temperature (Axialarry)
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Urine Output, {">"}6 times/day?
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Stool Pattern of the baby(Mention Colour/ how many times/day)
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Eyes of the baby
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Skin of the baby
            </th>
            {/* <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Redness or cracks on skinfolds
            </th> */}
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Yellow eyes
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Yellow skin
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Umbilical Cord Bleed
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              If Yes, Health Worker tied the cord with a clean thread?
            </th>
          </tr>
        </thead>
        <tbody>
          {examinations.map((exam, index) => (
            <tr key={index}>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="date"
                  value={exam.generalExamination.date}
                  onChange={(e) =>
                    handleExamChange(index, "date", e.target.value)
                  }
                  readOnly={index < existingExamsCount}
                  className="w-full border-none focus:outline-none"
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="number"
                  value={exam.generalExamination.weightInGrams}
                  onChange={(e) =>
                    handleExamChange(
                      index,
                      "weightInGrams",
                      Number(e.target.value)
                    )
                  }
                  readOnly={index < existingExamsCount}
                  className="w-full border-none focus:outline-none"
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="number"
                  value={exam.generalExamination.temperatureInCelsius}
                  onChange={(e) =>
                    handleExamChange(
                      index,
                      "temperatureInCelsius",
                      Number(e.target.value)
                    )
                  }
                  readOnly={index < existingExamsCount}
                  className="w-full border-none focus:outline-none"
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
              <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`urineOutput-${index}`}
                    value="Present"
                    checked={exam.generalExamination.urineOutput === true}
                    onChange={(e) =>
                      handleExamChange(index, "urineOutput", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`urineOutput-${index}`}
                    checked={exam.generalExamination.urineOutput === false}
                    value="Absent"
                    onChange={(e) =>
                      handleExamChange(index, "urineOutput", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="text"
                  value={exam.generalExamination.stoolPattern}
                  onChange={(e) =>
                    handleExamChange(index, "stoolPattern", e.target.value)
                  }
                  readOnly={index < existingExamsCount}
                  className="w-full border-none focus:outline-none"
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="text"
                  value={exam.generalExamination.eyesCondition}
                  onChange={(e) =>
                    handleExamChange(index, "eyesCondition", e.target.value)
                  }
                  readOnly={index < existingExamsCount}
                  className="w-full border-none focus:outline-none"
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`skinCondition-${index}`}
                    value="Soft"
                    onChange={(e) =>
                      handleExamChange(index, "skinCondition", e.target.value)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Soft
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`skinCondition-${index}`}
                    value="Engorged"
                    onChange={(e) =>
                      handleExamChange(index, "skinCondition", e.target.value)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Engorged
                </label>
              </td>
              {/* <td className="border border-gray-300 px-2 py-2">
                <div className="space-y-2">
                  <label className="flex items-center space-x-1 text-sm">
                    <input
                    readOnly={index < existingExamsCount}
                      type="checkbox"
                      checked={(exam.generalExamination.skinfoldCondition || []).includes("BUTTOCK")}
                      onChange={(e) => handleSkinFoldChange(index, "BUTTOCK", e.target.checked)}
                      className="form-checkbox"
                    />
                    <span>Buttock</span>
                  </label>
                  <label className="flex items-center space-x-1 text-sm">
                    <input
                    readOnly={index < existingExamsCount}
                      type="checkbox"
                      checked={(exam.generalExamination.skinfoldCondition || []).includes("THIGH")}
                      onChange={(e) => handleSkinFoldChange(index, "THIGH", e.target.checked)}
                      className="form-checkbox"
                    />
                    <span>Thigh</span>
                  </label>
                  <label className="flex items-center space-x-1 text-sm">
                    <input
                      type="checkbox"
                      checked={(exam.generalExamination.skinfoldCondition || []).includes("AXILLA")}
                      onChange={(e) => handleSkinFoldChange(index, "AXILLA", e.target.checked)}
                      className="form-checkbox"
                      readOnly={index < existingExamsCount}
                    />
                    <span>Axilla</span>
                  </label>
                </div>
              </td> */}
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`yellowEyes-${index}`}
                    value="Present"
                    checked={exam.generalExamination.yellowEyes === true}
                    onChange={(e) =>
                      handleExamChange(index, "yellowEyes", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Present
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`yellowEyes-${index}`}
                    checked={exam.generalExamination.yellowEyes === false}
                    value="Absent"
                    onChange={(e) =>
                      handleExamChange(index, "yellowEyes", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Absent
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`yellowSkin-${index}`}
                    value="Excessive"
                    checked={exam.generalExamination.yellowSkin === true}
                    onChange={(e) =>
                      handleExamChange(index, "yellowSkin", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Excessive
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`yellowSkin-${index}`}
                    value="Normal"
                    checked={exam.generalExamination.yellowSkin === false}
                    onChange={(e) =>
                      handleExamChange(index, "yellowSkin", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Normal
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`umbilicalCordBleed-${index}`}
                    value="Healthy"
                    checked={
                      exam.generalExamination.umbilicalCordBleed === true
                    }
                    onChange={(e) =>
                      handleExamChange(index, "umbilicalCordBleed", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Healthy
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`umbilicalCordBleed-${index}`}
                    value="Foul Smelling"
                    checked={
                      exam.generalExamination.umbilicalCordBleed === false
                    }
                    onChange={(e) =>
                      handleExamChange(index, "umbilicalCordBleed", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Foul Smelling
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`cleanThreadUsed-${index}`}
                    value="Healthy"
                    checked={exam.generalExamination.cleanThreadUsed === true}
                    onChange={(e) =>
                      handleExamChange(index, "cleanThreadUsed", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Healthy
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`cleanThreadUsed-${index}`}
                    value="Infected"
                    checked={exam.generalExamination.cleanThreadUsed === false}
                    onChange={(e) =>
                      handleExamChange(index, "cleanThreadUsed", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Infected
                </label>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="text-lg font-semibold pt-8 pb-4">Sepsis Markers</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              All Limbs limp?
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              How’s the baby Feeding?
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              How’s the cry of the baby?
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Abdomen
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Is the baby cold to touch?
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Is there any chest indrawing?
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Any Pus on the umbilicus?
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Respiratory Rate, {">"} 60 times/min.
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Birth Vaccine BCG (Yes / No)
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Birth Vaccine Hepatitis B (Yes / No)
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Birth Vaccine OPV (Yes / No)
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              Baby referred to higher centre (Yes/No)
            </th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">
              If Yes, Reason:
            </th>
          </tr>
        </thead>
        <tbody>
          {examinations.map((exam, index) => (
            <tr key={index}>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`allLimbsLimp-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.allLimbsLimp === true}
                    onChange={(e) =>
                      handleExamChange(index, "allLimbsLimp", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`allLimbsLimp-${index}`}
                    value="No"
                    checked={exam.sepsisMarkers.allLimbsLimp === false}
                    onChange={(e) =>
                      handleExamChange(index, "allLimbsLimp", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`feedingCondition-${index}`}
                    value="Feeding Less"
                    onChange={(e) =>
                      handleExamChange(
                        index,
                        "feedingCondition",
                        e.target.value
                      )
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Feeding Less
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`feedingCondition-${index}`}
                    value="Stopped"
                    onChange={(e) =>
                      handleExamChange(
                        index,
                        "feedingCondition",
                        e.target.value
                      )
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Stopped
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`cryCondition-${index}`}
                    value="Cry Weak"
                    onChange={(e) =>
                      handleExamChange(index, "cryCondition", e.target.value)
                    } 
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Cry Weak
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`cryCondition-${index}`}
                    value="Stopped"
                    onChange={(e) =>
                      handleExamChange(index, "cryCondition", e.target.value)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Stopped
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`abdomenCondition-${index}`}
                    value="Distended Abdomen"
                    onChange={(e) =>
                      handleExamChange(
                        index,
                        "abdomenCondition",
                        e.target.value
                      )
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Distended Abdomen
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`abdomenCondition-${index}`}
                    value="Baby Vomits Often"
                    onChange={(e) =>
                      handleExamChange(
                        index,
                        "abdomenCondition",
                        e.target.value
                      )
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Baby Vomits Often
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`coldToTouch-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.coldToTouch === true}
                    onChange={(e) =>
                      handleExamChange(index, "coldToTouch", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`coldToTouch-${index}`}
                    value="No"
                    checked={exam.sepsisMarkers.coldToTouch === false}
                    onChange={(e) =>
                      handleExamChange(index, "coldToTouch", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`chestIndrawing-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.chestIndrawing === true}
                    onChange={(e) =>
                      handleExamChange(index, "chestIndrawing", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`chestIndrawing-${index}`}
                    value="No"
                    checked={exam.sepsisMarkers.chestIndrawing === false}
                    onChange={(e) =>
                      handleExamChange(index, "chestIndrawing", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`pusOnUmbilicus-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.pusOnUmbilicus === true}
                    onChange={(e) =>
                      handleExamChange(index, "pusOnUmbilicus", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`pusOnUmbilicus-${index}`}
                    value="No"
                    checked={exam.sepsisMarkers.pusOnUmbilicus === false}
                    onChange={(e) =>
                      handleExamChange(index, "pusOnUmbilicus", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`respiratoryRate-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.respiratoryRate === true}
                    onChange={(e) =>
                      handleExamChange(index, "respiratoryRate", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`respiratoryRate-${index}`}
                    value="No"
                    checked={exam.sepsisMarkers.respiratoryRate === false}
                    onChange={(e) =>
                      handleExamChange(index, "respiratoryRate", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`bcgVaccination-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.bcgVaccination === true}
                    onChange={(e) =>
                      handleExamChange(index, "bcgVaccination", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`bcgVaccination-${index}`}
                    checked={exam.sepsisMarkers.bcgVaccination === false}
                    value="No"
                    onChange={(e) =>
                      handleExamChange(index, "bcgVaccination", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`hepatitisBVaccination-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.hepatitisBVaccination === true}
                    onChange={(e) =>
                      handleExamChange(index, "hepatitisBVaccination", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`hepatitisBVaccination-${index}`}
                    value="No"
                    checked={exam.sepsisMarkers.hepatitisBVaccination === false}
                    onChange={(e) =>
                      handleExamChange(index, "hepatitisBVaccination", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`opvVaccination-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.opvVaccination === true}
                    onChange={(e) =>
                      handleExamChange(index, "opvVaccination", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`opvVaccination-${index}`}
                    value="No"
                    checked={exam.sepsisMarkers.opvVaccination === false}
                    onChange={(e) =>
                      handleExamChange(index, "opvVaccination", false)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`referredToHigherCentre-${index}`}
                    value="Yes"
                    checked={exam.sepsisMarkers.referredToHigherCentre === true}
                    onChange={(e) =>
                      handleExamChange(index, "referredToHigherCentre", true)
                    }
                    readOnly={index < existingExamsCount}
                  />{" "}
                  Yes
                </label>
                <label className="flex items-center space-x-1 text-sm gap-x-1">
                  <input
                    type="radio"
                    name={`referredToHigherCentre-${index}`}
                    value="No"
                    checked={
                      exam.sepsisMarkers.referredToHigherCentre === false
                    }
                    readOnly={index < existingExamsCount}
                    onChange={(e) =>
                      handleExamChange(index, "referredToHigherCentre", false)
                    }
                  />{" "}
                  No
                </label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="text"
                  value={exam.sepsisMarkers.referralReason}
                  onChange={(e) =>
                    handleExamChange(index, "referralReason", e.target.value)
                  }
                  readOnly={index < existingExamsCount}
                  className="w-full border-none focus:outline-none"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={addRow}
      >
        Add Row
      </button>
    </div>
  );
};

export default GeneralExaminationTable;
