import React, { useEffect, useState } from "react";

const DynamicTable = ({ onChange, initialData = [], readonly = false }) => {
  const [columns] = useState(["Date", "Nutrition Powder 70gm/day", "IFA & Calcium"]);
  const [rows, setRows] = useState([["", "", ""]]);
  const [readonlyRows, setReadonlyRows] = useState([]);
  const [editableRows, setEditableRows] = useState([["", "", ""]]);

  useEffect(() => {
    if (initialData.length > 0) {
      const formattedRows = initialData.map(item => [
        item.date ? item.date.split('T')[0] : '',
        item.nutritionPowder || '',
        item.ifaCalcium || ''
      ]);
      setReadonlyRows(formattedRows);
      setEditableRows([["", "", ""]]);
    }
  }, [initialData]);

  const addRow = () => {
    setEditableRows([...editableRows, new Array(columns.length).fill("")]);
  };

  const handleRowChange = (rowIndex, colIndex, value) => {
    const updatedRows = editableRows.map((row, rIndex) =>
      rIndex === rowIndex ? row.map((cell, cIndex) => (cIndex === colIndex ? value : cell)) : row
    );
    setEditableRows(updatedRows);

    // Combine readonly and editable rows for onChange
    const allRows = [
      ...readonlyRows,
      ...updatedRows
    ];
    
    onChange(allRows.map((row) => ({
      date: row[0],
      nutritionPowder: row[1],
      ifaCalcium: row[2],
    })));
  };

  const renderInput = (rowIndex, colIndex, value, isReadonly) => {
    const commonProps = {
      value,
      readOnly: isReadonly,
      className: `w-full border-none focus:outline-none ${isReadonly ? 'bg-gray-100' : ''}`,
    };

    if (colIndex === 0) {
      return (
        <input
          type="date"
          onChange={(e) => !isReadonly && handleRowChange(rowIndex, colIndex, e.target.value)}
          {...commonProps}
        />
      );
    }

    return (
      <input
        type="text"
        onChange={(e) => !isReadonly && handleRowChange(rowIndex, colIndex, e.target.value)}
        {...commonProps}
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
          {/* Render readonly rows */}
          {readonlyRows.map((row, rowIndex) => (
            <tr key={`readonly-${rowIndex}`}>
              {row.map((cell, colIndex) => (
                <td key={colIndex} className="border border-gray-300 px-4 py-3">
                  {renderInput(rowIndex, colIndex, cell, true)}
                </td>
              ))}
            </tr>
          ))}
          
          {/* Render editable rows */}
          {editableRows.map((row, rowIndex) => (
            <tr key={`editable-${rowIndex}`}>
              {row.map((cell, colIndex) => (
                <td key={colIndex} className="border border-gray-300 px-4 py-3">
                  {renderInput(rowIndex, colIndex, cell, false)}
                </td>
              ))}
              {rowIndex === editableRows.length - 1 && (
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