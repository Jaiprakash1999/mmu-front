import React from "react";

const AncRecord = ({ ancCardCount = 0 , setActiveHealthTab = () => {}}) => {
  return (
    <div>
      <div>
        {Array.from({ length: ancCardCount }, (_, index) => (
          <div
            key={index}
            className="flex flex-col py-2 bg-white border-b border-[#4C6AF7]"
          >
            <div className="py-4 ms-4 grid grid-cols-5 items-center ">
              <div>ANC Card</div>
              <div>1</div>
              <div onClick={()=>{setActiveHealthTab("anc_card")}}>ANC Card</div>
              <div>MMU Staff 1</div>
              <div>22/01/2025</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AncRecord;
