
import Footer from "@/components/layout/Footer";
import NavbarComponent from "@/components/layout/navbar/NavbarComponent";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import React from "react";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <NavbarComponent />
      <main className="flex-1">{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default CommonLayout;
