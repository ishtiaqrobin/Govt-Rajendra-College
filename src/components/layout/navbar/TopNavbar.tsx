import React from "react";

import logo from "@/assets/logo/logo.png";
import gov_logo from "@/assets/logo/gov_logo.webp";
import Image from "next/image";

const TopNavbar = () => {
  return (
    <nav className="bg-primary/95 backdrop-blur-sm max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-2">
      <div className="max-w-3xl mx-auto flex justify-around items-center">
        <div>
          <Image
            src={logo}
            alt="Hasan Ali Chowdhury Logo"
            className="w-20 h-20"
            width={100}
            height={100}
          />
        </div>
        <div>
          <h1 className="text-4xl font-semibold font-bengali text-muted">
            হাসান আলী চৌধুরী কলেজ
          </h1>
          <p className="text-muted font-medium text-center font-bengali text-base mt-1">
            পার্বতীপুর, দিনাজপুর, রংপুর
          </p>
          <p className="text-muted font-medium text-center font-bengali text-base mt-1">
            College Code: 8001 || EIIN: 135435
          </p>
        </div>
        <div>
          <Image
            src={gov_logo}
            alt="Bangladesh Government Logo"
            className="w-20 h-20"
            width={100}
            height={100}
          />
        </div>
      </div>
    </nav>
  );
};

export default TopNavbar;
