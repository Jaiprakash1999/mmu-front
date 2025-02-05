import React, { useState } from "react";

const PostpartumCareTable = ({ examinations, handleExamChange, existingExamsCount }) => {
    console.log(examinations);
  const addRow = () => {
    handleExamChange(examinations.length, 'new', {
      date: "",
      anyComplaints: "",
      pallor: "",
      pulseRate: "",
      bloodPressure: "",
      temperature: "",
      breasts: "",
      nipples: "",
      uterusTenderness: "",
      bleedingPV: "",
      lochia: "",
      episiotomyTear: "",
      familyPlanningCounseling: "",
      otherComplications: ""
    });
  };

  return (
    <div className="py-4">
      <h2 className="text-lg font-semibold mb-4">Postpartum Care</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Date</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Any Complaints</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Pallor</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Pulse Rate</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Blood Pressure</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Temperature (C)</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Breasts</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Nipples</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Uterus Tenderness</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Bleeding P/V</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Lochia</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Episiotomy/Tear</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Family Planning Counselling</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Any Other Complications and Referral</th>
          </tr>
        </thead>
        <tbody>
          {examinations.map((exam, index) => (
            <tr key={index}>
              <td className="border border-gray-300 px-2 py-2">
                <input type="date" value={exam.date} onChange={(e) => handleExamChange(index, 'date', e.target.value)} className="w-full border-none focus:outline-none" readOnly={index < existingExamsCount} />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input type="text" value={exam.anyComplaints} onChange={(e) => handleExamChange(index, 'anyComplaints', e.target.value)} className="w-full border-none focus:outline-none" readOnly={index < existingExamsCount} />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input type="text" value={exam.pallor} onChange={(e) => handleExamChange(index, 'pallor', e.target.value)} className="w-full border-none focus:outline-none" readOnly={index < existingExamsCount} />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input type="text" value={exam.pulseRate} onChange={(e) => handleExamChange(index, 'pulseRate', e.target.value)} className="w-full border-none focus:outline-none"  readOnly={index < existingExamsCount}/>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input type="text" value={exam.bloodPressure} onChange={(e) => handleExamChange(index, 'bloodPressure', e.target.value)} className="w-full border-none focus:outline-none" readOnly={index < existingExamsCount}/>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input type="number" value={exam.temperature} onChange={(e) => handleExamChange(index, 'temperature', Number(e.target.value))} className="w-full border-none focus:outline-none" readOnly={index < existingExamsCount}/>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`breasts-${index}`} value="SOFT"  checked={exam.breasts === "SOFT"} onChange={(e) => handleExamChange(index, 'breasts', e.target.value)} readOnly={index < existingExamsCount}/> SOFT</label>
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`breasts-${index}`} value="ENGORGED"  checked={exam.breasts === "ENGORGED"} onChange={(e) => handleExamChange(index, 'breasts', e.target.value)} readOnly={index < existingExamsCount}/> ENGORGED</label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`nipples-${index}`} value="CRACKED"  checked={exam.nipples === "CRACKED"} onChange={(e) => handleExamChange(index, 'nipples', e.target.value)} readOnly={index < existingExamsCount}/> CRACKED</label>
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`nipples-${index}`} value="NORMAL"  checked={exam.nipples === "NORMAL"} onChange={(e) => handleExamChange(index, 'nipples', e.target.value)} readOnly={index < existingExamsCount}/> NORMAL</label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`uterusTenderness-${index}`} value="PRESENT"  checked={exam.uterusTenderness === "PRESENT"} onChange={(e) => handleExamChange(index, 'uterusTenderness', e.target.value)} readOnly={index < existingExamsCount}/> PRESENT</label>
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`uterusTenderness-${index}`} value="ABSENT" checked={exam.uterusTenderness === "ABSENT"} onChange={(e) => handleExamChange(index, 'uterusTenderness', e.target.value)} readOnly={index < existingExamsCount}/> ABSENT</label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`bleedingPV-${index}`} value="EXCESSIVE" checked={exam.bleedingPV === "EXCESSIVE"} onChange={(e) => handleExamChange(index, 'bleedingPV', e.target.value)} readOnly={index < existingExamsCount}/> EXCESSIVE</label>
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`bleedingPV-${index}`} value="NORMAL" checked={exam.bleedingPV === "NORMAL"} onChange={(e) => handleExamChange(index, 'bleedingPV', e.target.value)} readOnly={index < existingExamsCount}/> NORMAL</label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`lochia-${index}`} value="HEALTHY" checked={exam.lochia === "HEALTHY"} onChange={(e) => handleExamChange(index, 'lochia', e.target.value)} readOnly={index < existingExamsCount}/> HEALTHY</label>
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`lochia-${index}`} value="FOULSMELLING" checked={exam.lochia === "FOULSMELLING"}  onChange={(e) => handleExamChange(index, 'lochia', e.target.value)} readOnly={index < existingExamsCount}/> FOULSMELLING</label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`episiotomyTear-${index}`} value="HEALTHY" checked={exam.episiotomyTear === "HEALTHY"} onChange={(e) => handleExamChange(index, 'episiotomyTear', e.target.value)} readOnly={index < existingExamsCount}/> HEALTHY</label>
                <label className="flex items-center space-x-1 text-sm gap-x-1"><input type="radio" name={`episiotomyTear-${index}`} value="INFECTED" checked={exam.episiotomyTear === "INFECTED"}  onChange={(e) => handleExamChange(index, 'episiotomyTear', e.target.value)} readOnly={index < existingExamsCount}/> INFECTED</label>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input type="text" value={exam.familyPlanningCounseling} onChange={(e) => handleExamChange(index, 'familyPlanningCounseling', e.target.value)} className="w-full border-none focus:outline-none" readOnly={index < existingExamsCount}/>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input type="text" value={exam.otherComplications} onChange={(e) => handleExamChange(index, 'otherComplications', e.target.value)} className="w-full border-none focus:outline-none" readOnly={index < existingExamsCount}/>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={addRow}>Add Row</button>
    </div>
  );
};

export default PostpartumCareTable;
