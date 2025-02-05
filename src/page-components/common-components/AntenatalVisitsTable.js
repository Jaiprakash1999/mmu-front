const AntenatalVisitsTable = ({ visits, handleVisitChange, existingExamsCount = 0 }) => {
  const addRow = () => {
    handleVisitChange(visits.length, "new", {
      date: "",
      complaints: "",
      pogWeeks: null,
      weightInKg: null,
      pulseRateInBpm: null,
      bloodPressure: "",
      pallor: "",
      oedema: "",
      jaundice: "",
    });
  };

  return (
    <div className="py-4">
      <h2 className="text-lg font-semibold mb-4">Antenatal Visits</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-300">
              <th className="px-4 py-2 border-r border-gray-300">Date</th>
              <th className="px-4 py-2 border-r border-gray-300">Complaints</th>
              <th className="px-4 py-2 border-r border-gray-300">POG (Weeks)</th>
              <th className="px-4 py-2 border-r border-gray-300">Weight (Kg)</th>
              <th className="px-4 py-2 border-r border-gray-300">Pulse Rate (bpm)</th>
              <th className="px-4 py-2 border-r border-gray-300">Blood Pressure</th>
              <th className="px-4 py-2 border-r border-gray-300">Pallor</th>
              <th className="px-4 py-2 border-r border-gray-300">Oedema</th>
              <th className="px-4 py-2">Jaundice</th>
            </tr>
          </thead>
          <tbody>
            {visits.map((visit, index) => (
              <tr key={index} className="border-b border-gray-300">
                <td className="px-4 py-2 border-r border-gray-300">
                  <input
                    type="date"
                    value={visit.date.split('T')[0]}
                    onChange={(e) => handleVisitChange(index, "date", e.target.value)}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
                <td className="px-4 py-2 border-r border-gray-300">
                  <input
                    type="text"
                    value={visit.complaints}
                    onChange={(e) => handleVisitChange(index, "complaints", e.target.value)}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
                <td className="px-4 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={visit.pogWeeks}
                    onChange={(e) => handleVisitChange(index, "pogWeeks", Number(e.target.value))}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
                <td className="px-4 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={visit.weightInKg}
                    onChange={(e) => handleVisitChange(index, "weightInKg", Number(e.target.value))}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
                <td className="px-4 py-2 border-r border-gray-300">
                  <input
                    type="number"
                    value={visit.pulseRateInBpm}
                    onChange={(e) => handleVisitChange(index, "pulseRateInBpm", Number(e.target.value))}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
                <td className="px-4 py-2 border-r border-gray-300">
                  <input
                    type="text"
                    value={visit.bloodPressure}
                    onChange={(e) => handleVisitChange(index, "bloodPressure", e.target.value)}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
                <td className="px-4 py-2 border-r border-gray-300">
                  <input
                    type="text"
                    value={visit.pallor}
                    onChange={(e) => handleVisitChange(index, "pallor", e.target.value)}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
                <td className="px-4 py-2 border-r border-gray-300">
                  <input
                    type="text"
                    value={visit.oedema}
                    onChange={(e) => handleVisitChange(index, "oedema", e.target.value)}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
                <td className="px-4 py-2">
                  <input
                    type="text"
                    value={visit.jaundice}
                    onChange={(e) => handleVisitChange(index, "jaundice", e.target.value)}
                    className="w-full border-none focus:outline-none"
                    readOnly={index < existingExamsCount}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        onClick={addRow}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Add Row
      </button>
    </div>
  );
};

export default AntenatalVisitsTable;
