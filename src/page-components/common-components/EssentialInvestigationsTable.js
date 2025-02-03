import React, { useState } from "react";

const EssentialInvestigationsTable = ({ investigations, handleInvestigationChange }) => {
  const [columns, setColumns] = useState([
    "Date",
    "Urine Pregnancy Test",
    "Haemoglobin",
    "Urine Albumin",
    "Urine Sugar",
    "HIV Screening",
    "VDRL",
    "Hbs Ag",
    "Blood Sugar",
    "Ultra Sonography",
  ]);

  const [rows, setRows] = useState([
    {
      date: "",
      urinePregnancyTest: "",
      haemoglobin: "",
      urineAlbumin: "",
      urineSugar: "",
      hivScreening: "",
      vdrl: "",
      hbsAg: "",
      bloodSugar: "",
      ultraSonography: "",
    },
  ]);

  const handleInputChange = (rowIndex, field, value) => {
    const updatedRows = [...rows];
    updatedRows[rowIndex][field] = value;
    setRows(updatedRows);
  
    if (handleInvestigationChange) {
      handleInvestigationChange(updatedRows); 
    }
  };
  
  const addRow = () => {
    const newRow = {
      date: "",
      urinePregnancyTest: "",
      haemoglobin: "",
      urineAlbumin: "",
      urineSugar: "",
      hivScreening: "",
      vdrl: "",
      hbsAg: "",
      bloodSugar: "",
      ultraSonography: "",
    };
    const updatedRows = [...rows, newRow];
    setRows(updatedRows);
  
    if (handleInvestigationChange) {
      handleInvestigationChange(updatedRows); 
    }
  };
  

  return (
    <div className="py-4">
      <h2 className="text-lg font-semibold mb-4">Essential Investigations</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 px-2 py-2 bg-gray-100">Day</th>
            {columns.map((column, colIndex) => (
              <th key={colIndex} className="border border-gray-300 px-2 py-2 bg-gray-100" >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              <td className="border border-gray-300 px-2 py-2">Day {rowIndex + 1}</td>
              {columns.map((column, colIndex) => {
               const field = column
               .split(" ") // Split words
               .map((word, index) =>
                 index === 0
                   ? word.toLowerCase() // First word in lowercase
                   : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() // Capitalize following words
               )
               .join("");
                return (
                  <td key={colIndex} className="border border-gray-300 px-2 py-2">
                    {colIndex === 0 ? (
                      <input
                        type="date"
                        value={row.date}
                        onChange={(e) =>
                          handleInputChange(rowIndex, "date", e.target.value)
                        }
                        className="w-full border-none focus:outline-none "
                      />
                    ) : (
                      <input
                        type="text"
                        value={row[field]}
                        onChange={(e) =>
                          handleInputChange(rowIndex, field, e.target.value)
                        }
                        className="w-full border-none focus:outline-none "
                      />
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <button
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 flex items-center"
        onClick={addRow}
      >
        <span className="text-lg font-bold mr-2">+</span> Add Day
      </button>
    </div>
  );
};

export default EssentialInvestigationsTable;
