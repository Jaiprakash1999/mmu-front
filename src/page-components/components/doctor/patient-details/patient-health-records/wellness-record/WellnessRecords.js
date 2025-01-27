import moment from "moment";
import ListLoader from "../../../../../common-components/ListLoader";

const WellnessRecords = ({
  vitalData = [],
  isWellDataLoading = false,
  handleSelectedData = () => {},
}) => {
  return (
    <div className="border-b border-[#4C6AF7]">
      {isWellDataLoading ? (
        <ListLoader />
      ) : (
        <>
          {vitalData.length === 0 ? (
            <div className="text-red-500 text-center">No record found !</div>
          ) : (
            vitalData?.map((wellness, index) => {
              const { id, createdAt, createdBy } = wellness || {};
              return (
                <div
                  className="grid grid-cols-5 border-b last:border-b-0 px-5 py-2"
                  key={id}
                  onClick={() => handleSelectedData(wellness, "vitals_record")}
                >
                  <div>{index === 0 ? "Vitals Record" : null} </div>
                  <div>{index + 1}</div>
                  <div>{`vitals.${moment(createdAt).format(
                    "DD.MM.YYYY"
                  )}`}</div>
                  <div>{createdBy}</div>
                  <div>{moment(createdAt).format("DD/MM/YYYY | hh:mm A")} </div>
                </div>
              );
            })
          )}
        </>
      )}
    </div>
  );
};

export default WellnessRecords;
