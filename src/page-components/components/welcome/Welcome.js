import React from "react";
import Content from "./Content";
import Navbar from "../navbar/Navbar";
import Header from "../hip/header/Header";
import { useSelector } from "react-redux";
import MmuAdmin from "../mmu-admin/MmuAdmin";

const Welcome = () => {
  const activeNavbar = useSelector((state) => state.activeNavbar);

  return (
    <div className="w-full h-screen relative">
      <div className="relative z-50">
        <Header />
      </div>
      <div className="flex pt-14">
        <div className="fixed w-fit h-screen shadow">
          <Navbar />
        </div>
        <div className="w-[95.8%] ml-auto">
          {activeNavbar === "location" ? <MmuAdmin /> : <Content />}
        </div>
      </div>
    </div>
  );
};

export default Welcome;
