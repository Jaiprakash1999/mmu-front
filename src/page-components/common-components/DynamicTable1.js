import { useEffect, useState } from "react";

const DynamicTable1 = ({ onChange, initialData = {}, readonly = false }) => {
  const rowHeadings = ["Warm bag for Newborn", "Albendazole in II Trimester"];
  const [notes, setNotes] = useState(new Array(rowHeadings.length).fill(""));

  useEffect(() => {
    if (initialData) {
      setNotes([
        initialData.warmBagForNewborn || "",
        initialData.albendazoleSecondTrimester || ""
      ]);
    }
  }, [initialData]);

  const handleNoteChange = (rowIndex, value) => {
    if (readonly) return;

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
                  readOnly={readonly}
                  className={`w-full border-none focus:outline-none ${readonly ? 'bg-gray-100' : ''}`}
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
