import React from "react";
import Navbar from "./Navbar";
import TopNavbar from "./TopNavbar";

const NavbarComponent = () => {
  return (
    <div className="sticky lg:static top-0 z-50">
      <div className="hidden md:block">
        <TopNavbar />
      </div>
      <Navbar />
    </div>
  );
};

export default NavbarComponent;
