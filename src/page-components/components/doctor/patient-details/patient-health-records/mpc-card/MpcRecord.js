import React from "react";

const MpcRecord = ({ mcpRecordCount = 0 , setActiveHealthTab = () => {}}) => {
  return (
    <div>
      <div>
        {Array.from({ length: mcpRecordCount }, (_, index) => (
          <div
            key={index} // Assign a unique key for each record
            className="flex flex-col py-2 bg-white border-b border-[#4C6AF7]"
          >
            <div className="py-4 ms-4 grid grid-cols-5 items-center border-b">
              <div>MCP Card</div>
              <div>1</div>
              <div onClick={()=>{setActiveHealthTab("baseline_details")}}>Baseline Details and Pregnancy Overview</div>
              <div>MMU Staff 1</div>
              <div>22/01/2025</div>
            </div>
            <div className="py-4 ms-4 grid grid-cols-5 items-center border-b bg-[#F6F9FF]">
              <div></div>
              <div>2</div>
              <div onClick={()=>{setActiveHealthTab("i_do_kit")}}>I-DO Kit</div>
              <div>MMU Staff 1</div>
              <div>22/01/2025</div>
            </div>
            <div className="py-4 ms-4 grid grid-cols-5 items-center border-b">
              <div></div>
              <div>3</div>
              <div onClick={()=>{setActiveHealthTab("antenatal_care")}}>Antenatal Care (Periodic Care)</div>
              <div>MMU Staff 1</div>
              <div>22/01/2025</div>
            </div>
            <div className="py-4 ms-4 grid grid-cols-5 items-center border-b bg-[#F6F9FF]">
              <div></div>
              <div>4</div>
              <div onClick={()=>{setActiveHealthTab("post_natal_care")}}>Post natal & Post Partum care</div>
              <div>MMU Staff 1</div>
              <div>22/01/2025</div>
            </div>
            <div className="py-4 ms-4 grid grid-cols-5 items-center">
              <div></div>
              <div>5</div>
              <div onClick={()=>{setActiveHealthTab("care_of_baby")}}>Care of Baby</div>
              <div>MMU Staff 1</div>
              <div>22/01/2025</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MpcRecord;
