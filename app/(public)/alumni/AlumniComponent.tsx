"use client";

import Link from "next/link";
import React from "react";

const AlumniComponent: React.FC = () => {
  
  return (
    <div>
      <section
        className="relative w-full h-[300px] md:h-[300px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('/alumniImage.png')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 "></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-2  items-center justify-center h-full text-white text-center px-4 ">
          <h2 className="text-h2 ">About Us</h2>
          <div className="flex  items-center justify-center text-white text-center px-4">
            <Link className="text-p text-white hover:text-secondary" href={"/"}>
              Home{" "}
            </Link>
            <h2 className="text-p text-white "> / Alumni</h2>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default AlumniComponent;
