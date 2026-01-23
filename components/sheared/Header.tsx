"use client";

import React, { useEffect, useState } from "react";
import { NavigationBar } from "./NavigationBar";
import TopBar from "./TopBar";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="relative">
      {/* TopBar only when not sticky */}
      {!isSticky && <TopBar />}

      {/* Navigation Wrapper */}
      <div
        className={`
          transition-all duration-300 ease-in-out
          bg-primary z-50 px-2

          ${
            isSticky
              ? "fixed top-0  left-0 w-full shadow-md"
              : `
              relative w-full
              md:absolute md:-bottom-8 md:left-1/2 md:-translate-x-1/2
              md:w-[80%] lg:w-[75%]
            `
          }
        `}
      >
        <NavigationBar />
      </div>
    </header>
  );
};

export default Header;
