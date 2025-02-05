import React from "react";
import ListLoader from "../../../../../common-components/ListLoader";

const MpcRecord = ({
  mcpRecordData,
  isRecordLoading,
  setActiveHealthTab = () => {},
  handleSelectedData = () => {},
}) => {
  return (
    <div className="border-b border-[#4C6AF7]">
      {isRecordLoading ? (
        <ListLoader />
      ) : (
        <>
          {mcpRecordData.length === 0 ? (
            <div className="text-red-500 text-center">
              {/* {t("No records found !")} */}
            </div>
          ) : (
            mcpRecordData?.map((mcpRecord, index) => {
              return (
                <div
                  key={index} // Assign a unique key for each record
                  className="flex flex-col py-2 bg-white border-b border-[#4C6AF7]"
                >
                  <div className="py-4 ms-4 grid grid-cols-5 items-center border-b">
                    <div>MCP Card</div>
                    <div>1</div>
                    <div
                     onClick={() =>
                      handleSelectedData(mcpRecord, "baseline_details")
                    }
                    >
                      Baseline Details and Pregnancy Overview
                    </div>
                    <div>MMU Staff 1</div>
                    <div>22/01/2025</div>
                  </div>
                  <div className="py-4 ms-4 grid grid-cols-5 items-center border-b bg-[#F6F9FF]">
                    <div></div>
                    <div>2</div>
                    <div
                       onClick={() =>
                        handleSelectedData(mcpRecord, "i_do_kit")
                      }
                    >
                      I-DO Kit
                    </div>
                    <div>MMU Staff 1</div>
                    <div>22/01/2025</div>
                  </div>
                  <div className="py-4 ms-4 grid grid-cols-5 items-center border-b">
                    <div></div>
                    <div>3</div>
                    <div
                        onClick={() =>
                          handleSelectedData(mcpRecord, "antenatal_care")
                        }
                    >
                      Antenatal Care (Periodic Care)
                    </div>
                    <div>MMU Staff 1</div>
                    <div>22/01/2025</div>
                  </div>
                  <div className="py-4 ms-4 grid grid-cols-5 items-center border-b bg-[#F6F9FF]">
                    <div></div>
                    <div>4</div>
                    <div
                      onClick={() =>
                        handleSelectedData(mcpRecord, "post_natal_care")
                      }
                    >
                      Post natal & Post Partum care
                    </div>
                    <div>MMU Staff 1</div>
                    <div>22/01/2025</div>
                  </div>
                  <div className="py-4 ms-4 grid grid-cols-5 items-center">
                    <div></div>
                    <div>5</div>
                    <div
                      onClick={() => {
                        setActiveHealthTab("care_of_baby");
                      }}
                    >
                      Care of Baby
                    </div>
                    <div>MMU Staff 1</div>
                    <div>22/01/2025</div>
                  </div>
                </div>
              );
            })
          )}
        </>
      )}
    </div>
  );
};

export default MpcRecord;
