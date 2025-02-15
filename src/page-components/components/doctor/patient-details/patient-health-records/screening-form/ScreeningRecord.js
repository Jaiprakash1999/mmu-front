import moment from "moment";
import ListLoader from "../../../../../common-components/ListLoader";
import { useTranslation } from "react-i18next";

const ScreeningRecord = ({
  screeninData = [],
  isScreeningDataLoading = false,
  handleSelectedData = () => {},
}) => {
  const { t } = useTranslation();
  return (
    <div className="border-b border-[#4C6AF7]">
      {isScreeningDataLoading ? (
        <ListLoader />
      ) : (
        <>
          {screeninData.length === 0 ? (
            <div className="text-red-500 text-center">
              {t("No records found !")}
            </div>
          ) : (
            screeninData?.map((screening, index) => {
              const { id, createdAt, createdBy } = screening || {};
              return (
                <div
                  className="grid grid-cols-5 border-b last:border-b-0 px-5 py-2"
                  key={id}
                  onClick={() =>
                    handleSelectedData(screening, "screening_form")
                  }
                >
                  <div>{index === 0 ? t("Screening Form") : null} </div>
                  <div>{index + 1}</div>
                  <div>{`${t("screening")}.${moment(createdAt).format(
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

export default ScreeningRecord;
