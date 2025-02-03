import React, { useState } from "react";

const DynamicTable1 = ({ onChange }) => {
    const rowHeadings = ["Warm bag for Newborn", "Albendazole in II Trimester"];
    const [notes, setNotes] = useState(new Array(rowHeadings.length).fill(""));
  
    const handleNoteChange = (rowIndex, value) => {
      const updatedNotes = [...notes];
      updatedNotes[rowIndex] = value;
      setNotes(updatedNotes);
      onChange({
        warmBagForNewborn: updatedNotes[0],
        albendazoleSecondTrimester: updatedNotes[1],
      });
    };
  
    return (
      <div className="py-4">
        <table className="min-w-[50%] border-collapse border border-gray-300 relative">
          <tbody>
            {rowHeadings.map((heading, rowIndex) => (
              <tr key={rowIndex}>
                <td className="border border-gray-300 px-4 py-3">{heading}</td>
                <td className="border border-gray-300 px-4 py-3">
                  <input
                    type="text"
                    value={notes[rowIndex]}
                    onChange={(e) => handleNoteChange(rowIndex, e.target.value)}
                    className="w-full border-none focus:outline-none"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };
  
  export default DynamicTable1;
  