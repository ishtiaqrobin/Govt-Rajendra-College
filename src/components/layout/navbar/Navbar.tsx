"use client"

import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetClose } from "@/components/ui/sheet";
// import { useAuth } from "@/context/AuthContext";
import logo from "@/assets/logo/logo.png";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import Image from "next/image";

const useAuth = () => {
  return {
    user: {
      role: "admin",
      name: "Admin",
      email: "admin@gmail.com",
      id: "1",
    },
    logout: () => { },
  };
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({
    academic: false,
    other: false,
  });
  const [openDropdownsMobile, setOpenDropdownsMobile] = useState({
    academic: false,
    other: false,
  });
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  // Desktop dropdown toggle functions
  const toggleAcademicDropdown = () => {
    setOpenDropdowns((prev) => ({
      ...prev,
      academic: !prev.academic,
      other: false, // Close other dropdown when opening this one
    }));
  };

  const toggleOtherDropdown = () => {
    setOpenDropdowns((prev) => ({
      ...prev,
      other: !prev.other,
      academic: false, // Close academic dropdown when opening this one
    }));
  };

  // Mobile dropdown toggle functions
  const toggleAcademicDropdownMobile = () => {
    setOpenDropdownsMobile((prev) => ({
      ...prev,
      academic: !prev.academic,
      other: false, // Close other dropdown when opening this one
    }));
  };

  const toggleOtherDropdownMobile = () => {
    setOpenDropdownsMobile((prev) => ({
      ...prev,
      other: !prev.other,
      academic: false, // Close academic dropdown when opening this one
    }));
  };

  const handleLogout = async () => {
    await logout();
    // toast({
    //   title: "লগ আউট",
    //   description: "আপনি সফলভাবে লগ আউট করেছেন।",
    // });
    toast.success("আপনি সফলভাবে লগ আউট করেছেন।");
    router.push("/");
  };

  const menuItems = [
    { label: "হোম", labelEn: "Home", href: "/" },
    { label: "নোটিশ", labelEn: "Notice", href: "/notices" },
    { label: "আমাদের সম্পর্কে", labelEn: "About", href: "/about-us" },
    {
      label: "শিক্ষক ও কর্মচারী",
      labelEn: "Teachers & Staff",
      href: "/teachers",
    },
    {
      label: "শিক্ষার্থী",
      labelEn: "Students",
      href: "/students",
    },
    {
      label: "একাডেমিক তথ্য",
      labelEn: "Academic Info",
      dropdown: true,
      dropdownKey: "academic",
      children: [
        { label: "পাঠসূচি", href: "/syllabus" },
        { label: "ক্লাস রুটিন", href: "/class-routine" },
        { label: "পরীক্ষার রুটিন", href: "/exam-routine" },
        { label: "পরীক্ষার ফলাফল", href: "/exam-result" },
        { label: "একাডেমিক সাবজেক্ট", href: "/academic-subjects" },
      ],
    },
    {
      label: "অন্যান্য",
      labelEn: "Other",
      dropdown: true,
      dropdownKey: "other",
      children: [
        { label: "MPO", href: "/college-mpo" },
        { label: "স্বীকৃতি", href: "/recognition" },
        { label: "অনুমতি", href: "/permission" },
        { label: "কমিটি", href: "/committees" },
      ],
    },
    { label: "গ্যালারি", labelEn: "Gallery", href: "/gallery" },
    { label: "ইভেন্ট", labelEn: "Events", href: "/events" },
    { label: "যোগাযোগ", labelEn: "Contact", href: "/contact" },
  ];

  return (
    <nav className=" bg-primary/95 backdrop-blur-sm border-b border-primary/20 shadow-elegant">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-16">
          {/* Logo and Institution Name */}
          <div className="flex items-center space-x-4 md:hidden ">
            <div className="flex-shrink-0">
              <Link href="/">
                <Image
                  src={logo}
                  alt="logo"
                  className="w-12 h-12"
                  width={100}
                  height={100}
                />
              </Link>
            </div>
            <div className="hidden lg:block">
              <h1 className="text-primary-foreground font-bengali font-semibold text-lg">
                হাসান আলী চৌধুরী কলেজ
              </h1>
              <p className="text-primary-foreground/80 font-english text-sm">
                Hasan Ali Chowdhury College
              </p>
            </div>
          </div>

          {/* মোবাইলে কলেজের নাম মাঝখানে দেখানোর জন্য */}
          <div className="flex-1 flex justify-center md:hidden">
            <h1 className="text-primary-foreground font-bengali font-semibold text-lg">
              হাসান আলী চৌধুরী কলেজ
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block ">
            <div className="ml-10 flex items-baseline space-x-4 ">
              {menuItems.map((item) =>
                item.dropdown ? (
                  <DropdownMenu
                    key={item.label}
                    onOpenChange={(open) => {
                      if (item.dropdownKey === "academic") {
                        setOpenDropdowns((prev) => ({
                          ...prev,
                          academic: open,
                          other: false,
                        }));
                      } else if (item.dropdownKey === "other") {
                        setOpenDropdowns((prev) => ({
                          ...prev,
                          other: open,
                          academic: false,
                        }));
                      }
                    }}
                  >
                    <DropdownMenuTrigger asChild>
                      <span
                        className="text-primary-foreground hover:text-primary-foreground/80 px-3 py-2 rounded-md text-sm md:text-base font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10 cursor-pointer inline-flex items-center gap-1"
                        onClick={() => {
                          if (item.dropdownKey === "academic") {
                            toggleAcademicDropdown();
                          } else if (item.dropdownKey === "other") {
                            toggleOtherDropdown();
                          }
                        }}
                      >
                        {item.label}
                        <ChevronDown
                          className={`ml-1 h-4 w-4 transition-transform duration-200 ${openDropdowns[
                            item.dropdownKey as keyof typeof openDropdowns
                          ]
                            ? "rotate-180"
                            : "rotate-0"
                            }`}
                        />
                      </span>
                    </DropdownMenuTrigger>
                    {openDropdowns[
                      item.dropdownKey as keyof typeof openDropdowns
                    ] && (
                        <DropdownMenuContent
                          align="start"
                          className="bg-primary/95 text-primary-foreground border border-primary/20 shadow-elegant space-y-1 mt-4"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href as string}
                              className={`block text-primary-foreground hover:text-primary-foreground/80 px-1 py-[2px] rounded-md text-sm font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10 ${pathname === child.href
                                ? "bg-primary-foreground/20 text-primary"
                                : ""
                                }`}
                            >
                              <DropdownMenuItem className="font-bengali cursor-pointer hover:bg-primary-foreground/10 hover:text-primary-foreground/80 transition-colors duration-200">
                                {child.label}
                              </DropdownMenuItem>
                            </Link>
                          ))}
                        </DropdownMenuContent>
                      )}
                  </DropdownMenu>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href as string}
                    className={`text-primary-foreground hover:text-primary-foreground/80 px-3 py-2 rounded-md text-sm font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10 ${item.href !== "/" && pathname === item.href
                      ? "bg-primary-foreground/20 text-primary"
                      : ""
                      }`}
                  >
                    {item.label}
                  </Link>
                )
              )}
              {/* Toggle Sign In / Dashboard/Logout for desktop */}
              {!user && (
                <Link
                  href="/sign-in"
                  className="text-primary-foreground hover:text-primary-foreground/80 px-3 py-2 rounded-md text-sm font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10"
                >
                  সাইন ইন
                </Link>
              )}
              {user &&
                (user.role === "Admin" || user.role === "SuperAdmin" || user.role === "Moderator") && (
                  <Link
                    href="/dashboard"
                    className="text-primary-foreground hover:text-primary-foreground/80 px-3 py-2 rounded-md text-sm font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10"
                  >
                    ড্যাশবোর্ড
                  </Link>
                )}
              {user && user.role !== "Admin" && user.role !== "SuperAdmin" && user.role !== "Moderator" && (
                <Button
                  onClick={handleLogout}
                  className="text-primary-foreground hover:text-primary-foreground/80 px-3 py-2 rounded-md text-sm font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10 bg-transparent border-none"
                >
                  লগআউট
                </Button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(true)}
              className="text-primary-foreground hover:text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer/Sheet */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="left"
          className="p-0 w-4/5 max-w-[80vw] h-full min-h-screen bg-primary/95 backdrop-blur-sm"
        >
          <div className="flex flex-col h-full min-h-screen">
            <div className="flex items-center justify-between px-4 py-4 border-b border-primary/20">
              <div className="flex items-center space-x-2">
                <Image
                  src={logo}
                  alt="logo"
                  className="w-10 h-10"
                  width={100}
                  height={100}
                />
                <div>
                  <h1 className="text-primary-foreground font-bengali font-semibold text-lg">
                    হাসান আলী চৌধুরী কলেজ
                  </h1>
                  <p className="text-primary-foreground/80 font-english text-xs">
                    Hasan Ali Chowdhury College
                  </p>
                </div>
              </div>
              <SheetClose asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-primary-foreground"
                >
                  <X className="h-6 w-6" />
                </Button>
              </SheetClose>
            </div>
            <div className="flex-1 overflow-y-auto px-2 pt-4 pb-6 space-y-1">
              {menuItems.map((item) => {
                if (item.dropdown) {
                  // মোবাইলের জন্য কাস্টম এক্সপ্যান্ডেবল সাবমেনু
                  return (
                    <div key={item.label}>
                      <span
                        className="text-primary-foreground hover:text-primary-foreground/80 px-3 py-2 rounded-md text-base font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10 cursor-pointer inline-flex items-center gap-1 w-full"
                        onClick={() => {
                          if (item.dropdownKey === "academic") {
                            toggleAcademicDropdownMobile();
                          } else if (item.dropdownKey === "other") {
                            toggleOtherDropdownMobile();
                          }
                        }}
                      >
                        {item.label}
                        <ChevronDown
                          className={`ml-1 h-4 w-4 transition-transform duration-200 ${openDropdownsMobile[
                            item.dropdownKey as keyof typeof openDropdownsMobile
                          ]
                            ? "rotate-180"
                            : "rotate-0"
                            }`}
                        />
                      </span>
                      {openDropdownsMobile[
                        item.dropdownKey as keyof typeof openDropdownsMobile
                      ] && (
                          <div className="pl-6 py-1 space-y-1">
                            {item.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`block text-primary-foreground hover:text-primary-foreground/80 px-2 py-1 rounded-md text-base font-bengali transition-colors duration-200 hover:bg-primary-foreground/10 ${pathname === child.href
                                  ? "bg-primary-foreground/20 text-primary"
                                  : ""
                                  }`}
                                onClick={() => setIsOpen(false)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        )}
                    </div>
                  );
                } else {
                  // অন্য মেনু আইটেম
                  return (
                    <Link
                      key={item.href}
                      href={item.href as string}
                      className={`text-primary-foreground hover:text-primary-foreground/80 block px-3 py-2 rounded-md text-base font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10 ${item.href !== "/" && pathname === item.href
                        ? "bg-primary-foreground/20 text-primary"
                        : ""
                        }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                }
              })}
              {/* Toggle Sign In / Dashboard/Logout for mobile */}
              {!user && (
                <Link
                  href="/sign-in"
                  className="text-primary-foreground hover:text-primary-foreground/80 block px-3 py-2 rounded-md text-base font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10"
                  onClick={() => setIsOpen(false)}
                >
                  সাইন ইন
                </Link>
              )}
              {user && user.role === "Admin" && (
                <Link
                  href="/dashboard"
                  className="text-primary-foreground hover:text-primary-foreground/80 block px-3 py-2 rounded-md text-base font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10"
                  onClick={() => setIsOpen(false)}
                >
                  ড্যাশবোর্ড
                </Link>
              )}
              {user && user.role !== "Admin" && (
                <Button
                  onClick={() => {
                    setIsOpen(false);
                    handleLogout();
                  }}
                  className="text-primary-foreground hover:text-primary-foreground/80 block px-3 py-2 rounded-md text-base font-medium font-bengali transition-colors duration-200 hover:bg-primary-foreground/10 bg-transparent border-none"
                >
                  লগআউট
                </Button>
              )}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  );
};

export default Navbar;
