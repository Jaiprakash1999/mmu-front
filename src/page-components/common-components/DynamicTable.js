import React, { useState } from "react";

const DynamicTable = ({ onChange }) => {
  const [columns, setColumns] = useState(["Date", "Nutrition Powder 70gm/day", "IFA & Calcium"]);
  const [rows, setRows] = useState([["", "", ""]]);

  const addRow = () => {
    setRows([...rows, new Array(columns.length).fill("")]);
  };

  const handleRowChange = (rowIndex, colIndex, value) => {
    const updatedRows = rows.map((row, rIndex) =>
      rIndex === rowIndex ? row.map((cell, cIndex) => (cIndex === colIndex ? value : cell)) : row
    );
    setRows(updatedRows);
    onChange(updatedRows.map((row) => ({
      date: row[0],
      nutritionPowder: row[1],
      ifaCalcium: row[2],
    })));
  };

  const renderInput = (rowIndex, colIndex, value) => {
    // If it's the first column (Date), render date input
    if (colIndex === 0) {
      return (
        <input
          type="date"
          value={value}
          onChange={(e) => handleRowChange(rowIndex, colIndex, e.target.value)}
          className="w-full border-none focus:outline-none"
        />
      );
    }
    // For other columns, render text input
    return (
      <input
        type="text"
        value={value}
        onChange={(e) => handleRowChange(rowIndex, colIndex, e.target.value)}
        className="w-full border-none focus:outline-none"
      />
    );
  };

  return (
    <div className="py-4">
      <table className="min-w-[60%] border-collapse border border-gray-300 relative">
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={index} className="border border-gray-300 px-4 py-3 text-left">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, colIndex) => (
                <td key={colIndex} className="border border-gray-300 px-4 py-3">
                  {renderInput(rowIndex, colIndex, cell)}
                </td>
              ))}
              {rowIndex === rows.length - 1 && (
                <td className="px-2 text-center">
                  <button onClick={addRow} className="text-blue-500 text-lg font-bold">+</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DynamicTable;