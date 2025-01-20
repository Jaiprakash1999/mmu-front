import React from "react";
import digitalMission from "../../../../images/digital-mission.svg";
import parchaaABDM from "../../../../images/abdm-parchaa.svg";
import nationalHealthAuthority from "../../../../images/national-health-authority.svg";
import rightArrow from "../../../../images/arrow-right.svg";
import ParchaaLogo from "../../../../images/parchaa.svg";

const Home = () => {
  return (
    <div>
      <div className="flex items-center justify-center text-3xl gap-5">
        <img src={ParchaaLogo} alt="ParchaaLogo" height={70} width={70} />
        <span className="text-[#4B6AF5]">parchaa</span>
        <span className="text-[#14C4D9]">for MMUs</span>
      </div>
      <div className="mt-7 text-center text-4xl font-medium">
        <div className="text-primary mb-5 text-center ">
          Bringing Healthcare Within
        </div>
        <div className="">Reach Everywhere</div>
      </div>

      <div className="flex my-10 justify-center item-center">
        <div className="text-lg me-8 font-medium text-[#6B7280]">
          APPROVED BY
        </div>
        <img src={nationalHealthAuthority} alt="nationalHealthAuthority" />
      </div>
    </div>
  );
};

export default Home;
