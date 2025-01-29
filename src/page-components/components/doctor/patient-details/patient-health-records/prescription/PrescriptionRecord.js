import { useTranslation } from "react-i18next";
import ListLoader from "../../../../../common-components/ListLoader";
import moment from "moment";
const PrescriptionRecord = ({
  handleSelectedData = () => {},
  prescriptionData = [],
  isRecordLoading = false,
}) => {
  const { t } = useTranslation();
  return (
    <div className="border-b border-[#4C6AF7]">
      {isRecordLoading ? (
        <ListLoader />
      ) : (
        <>
          {prescriptionData.length === 0 ? (
            <div className="text-red-500 text-center">
              {t("No records found !")}
            </div>
          ) : (
            prescriptionData?.map((prescription, index) => {
              const { id, createdAt, createdBy } = prescription || {};
              return (
                <div
                  className="grid grid-cols-5 border-b last:border-b-0 px-5 py-2"
                  key={id}
                  onClick={() =>
                    handleSelectedData(prescription, "prescription")
                  }
                >
                  <div>{index === 0 ? t("Prescription Record") : null} </div>
                  <div>{index + 1}</div>
                  <div>{`${t("prescription")}.${moment(createdAt).format(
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

export default PrescriptionRecord;
