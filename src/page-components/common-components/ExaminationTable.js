import React from "react";

const ExaminationTable = ({ 
  examination, 
  handleExaminationChange, 
  isReadOnly = false 
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-[80%] border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-4 py-2 text-center text-sm font-medium bg-gray-100">Heart</th>
            <th className="border border-gray-300 px-4 py-2 text-center text-sm font-medium bg-gray-100">Lungs</th>
            <th className="border border-gray-300 px-4 py-2 text-center text-sm font-medium bg-gray-100">
              Breasts <br />
              <span className="text-xs">(check for inverted nipple)</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-300 px-4 py-6 ">
              <input
                type="text"
                value={examination.heart}
                onChange={(e) => handleExaminationChange('heart', e.target.value)}
                className="w-full border-none focus:outline-none"
                readOnly={isReadOnly}
              />
            </td>
            <td className="border border-gray-300 px-4 py-6 ">
              <input
                type="text"
                value={examination.lungs}
                onChange={(e) => handleExaminationChange('lungs', e.target.value)}
                className="w-full border-none focus:outline-none"
                readOnly={isReadOnly}
              />
            </td>
            <td className="border border-gray-300 px-4 py-6 ">
              <input
                type="text"
                value={examination.breasts}
                onChange={(e) => handleExaminationChange('breasts', e.target.value)}
                className="w-full border-none focus:outline-none"
                readOnly={isReadOnly}
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default ExaminationTable;
