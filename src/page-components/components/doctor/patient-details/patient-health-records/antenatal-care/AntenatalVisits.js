import { useTranslation } from "react-i18next";

const AntenatalVisitsForm = ({
  antenatalCare = {},
  handleAntenatalCare = () => {},
  addVisitColumn = () => {},
  deleteVisitColumn = () => {},
}) => {
  const { t } = useTranslation();

  const visitFields =
    antenatalCare.antenatalVisits.length > 0
      ? Object.keys(antenatalCare.antenatalVisits[0]).filter(
          (field) => field !== "visitDay"
        )
      : [];

  return (
    <div className="my-4 w-full overflow-x-scroll">
      <h1 className="text-base uppercase mt-2 mb-1">{t("Antenatal Visits")}</h1>

      <table className="w-full overflow-x-scroll font-normal border border-gray-300">
        <thead>
          <tr className="bg-gray-100  border-b">
            <th className="px-4 font-normal py-2 text-left">Day</th>
            {antenatalCare.antenatalVisits.map((visit, index) => (
              <th
                key={index}
                className="px-4  w-full py-2 text-center relative"
              >
                {visit.visitDay}
                {/* <button
                    onClick={() => deleteVisitColumn(index)}
                    className="text-red-500 absolute top-0 right-0 px-2"
                  >
                    🗑️
                  </button> */}
              </th>
            ))}
            <th className="px-4 py-2">
              <button
                onClick={addVisitColumn}
                className="text-blue-500 text-xl"
              >
                +
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {visitFields.map((field, i) => (
            <tr key={i} className="border-b">
              <td className="px-4 py-2 font-medium">
                {field.replace(/([A-Z])/g, " $1").trim()}
              </td>
              {antenatalCare.antenatalVisits.map((visit, index) => (
                <td key={index} className="px-4 w-full overflow-x-scroll py-2">
                  <input
                    type="text"
                    value={visit[field] || ""}
                    onChange={(e) => handleAntenatalCare(e, index, field)}
                    className="w-full border rounded px-2 py-1"
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={addVisitColumn}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Visit
      </button>

      <button
        onClick={() => console.log(antenatalCare)}
        className="mt-4 bg-green-500 text-white px-4 py-2 rounded ml-2"
      >
        Submit
      </button>
    </div>
  );
};

export default AntenatalVisitsForm;
