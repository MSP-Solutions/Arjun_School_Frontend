"use client";

import React, { useEffect, useRef, useState } from "react";
import { NavigationBar } from "./NavigationBar";
import TopBar from "./TopBar";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }

    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // Sticky only after passing TopBar height
      setIsSticky(currentScroll > 60);

      lastScrollY = currentScroll;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Spacer to prevent layout jump */}
      {isSticky && <div style={{ height: headerHeight }} />}

      <header ref={headerRef} className="relative z-50">
        {/* TopBar hides smoothly */}
        <div
          className={`transition-all duration-300 overflow-hidden ${
            isSticky ? "h-0 opacity-0" : "h-auto opacity-100"
          }`}
        >
          <TopBar />
        </div>

        {/* Navigation */}
        <div
          className={`transition-all duration-300 bg-white px-2 ${
            isSticky
              ? "fixed top-0 left-0 w-full shadow-md"
              : "relative mx-auto md:w-[80%] lg:w-[75%]"
          }`}
        >
          <div>
            <NavigationBar />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
