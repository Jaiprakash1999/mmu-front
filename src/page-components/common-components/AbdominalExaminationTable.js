import React, { useState } from "react";

const AbdominalExaminationTable = ({ examinations, handleExamChange, existingExamsCount = 0 }) => {
  const addRow = () => {
    handleExamChange(examinations.length, 'new', {
      date: "",
      fundalHeight: "",
      liePresentation: "",
      fetalMovements: "",
      fetalHeartRatePerMin: null,
      pvIfDone: ""
    });
  };
  return (
    <div className="py-4">
      <h2 className="text-lg font-semibold mb-4">Abdominal Examination</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Date</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Fundal Height Weeks/cm</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Lie/ Presentation</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Fetal Movements</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">Fetal heart rate/ min.</th>
            <th className="border border-gray-300 px-2 py-2 bg-[#F9FAFB]">P/V if done</th>
          </tr>
        </thead>
        <tbody>
          {examinations.map((exam, index) => (
            <tr key={index}>
              <td className="border border-gray-300 px-2 py-2">
               <input
                  type="date"
                  value={exam.date.split('T')[0]}
                  onChange={(e) => handleExamChange(index, 'date', e.target.value)}
                  className="w-full border-none focus:outline-none"
                  readOnly={index < existingExamsCount}
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="text"
                  value={exam.fundalHeight}
                  onChange={(e) => handleExamChange(index, 'fundalHeight', e.target.value)}
                  className="w-full border-none focus:outline-none"
                  readOnly={index < existingExamsCount}
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="text"
                  value={exam.liePresentation}
                  onChange={(e) => handleExamChange(index, 'liePresentation', e.target.value)}
                  className="w-full border-none focus:outline-none"
                  readOnly={index < existingExamsCount}
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <div className="flex flex-col items-start">
                  <label className="flex items-center space-x-1">
                    <input
                      type="radio"
                      name={`fetalMovements-${index}`}
                      value="NORMAL"
                      checked={exam.fetalMovements === "NORMAL"}
                      onChange={(e) => handleExamChange(index, 'fetalMovements', e.target.value)}
                      className="form-radio"
                      readOnly={index < existingExamsCount}
                    />
                    <span className="text-sm">Normal</span>
                  </label>
                  <label className="flex items-center space-x-1">
                    <input
                      type="radio"
                      name={`fetalMovements-${index}`}
                      value="REDUCED"
                      checked={exam.fetalMovements === "REDUCED"}
                      onChange={(e) => handleExamChange(index, 'fetalMovements', e.target.value)}
                      className="form-radio"
                      readOnly={index < existingExamsCount}
                    />
                    <span className="text-sm">Reduced</span>
                  </label>
                  <label className="flex items-center space-x-1">
                    <input
                      type="radio"
                      name={`fetalMovements-${index}`}
                      value="ABSENT"
                      checked={exam.fetalMovements === "ABSENT"}
                      onChange={(e) => handleExamChange(index, 'fetalMovements', e.target.value)}
                      className="form-radio"
                      readOnly={index < existingExamsCount}
                    />
                    <span className="text-sm">Absent</span>
                  </label>
                </div>
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="number"
                  value={exam.fetalHeartRatePerMin}
                  onChange={(e) => handleExamChange(index, 'fetalHeartRatePerMin', Number(e.target.value))}
                  className="w-full border-none focus:outline-none"
                  readOnly={index < existingExamsCount}
                />
              </td>
              <td className="border border-gray-300 px-2 py-2">
                <input
                  type="text"
                  value={exam.pvIfDone}
                  onChange={(e) => handleExamChange(index, 'pvIfDone', e.target.value)}
                  className="w-full border-none focus:outline-none"
                  readOnly={index < existingExamsCount}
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
export default AbdominalExaminationTable;
