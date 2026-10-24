"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { axiosInstance } from "@/utils/axiosinstance";

interface PopUpData {
  id: number;
  image: string;
}

const PopUpBanner: React.FC = () => {
  const [show, setShow] = useState<boolean>(false);
  const [popUpData, setPopUpData] = useState<PopUpData | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    axiosInstance
      .get("/api/notice")
      .then(res => {
        // Take first notice only if it has a valid image
        if (Array.isArray(res.data) && res.data.length > 0) {
          const firstBanner = res.data[0];
          if (
            firstBanner &&
            typeof firstBanner.image === "string" &&
            firstBanner.image.trim() !== ""
          ) {
            setPopUpData(firstBanner);
            timer = setTimeout(() => {
              setShow(true);
            }, 800);
          }
        }
      })
      .catch(err => {
        console.error("Failed to load popup notice:", err);
      });

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  // Lock background scroll only when popup banner is actively visible
  useEffect(() => {
    if (show && popUpData?.image) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [show, popUpData]);

  if (!show || !popUpData || !popUpData.image) {
    return null;
  }

  return (
    <div
      onClick={() => setShow(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
    >
      <div
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-lg overflow-hidden shadow-xl"
      >
        {/* Close Button */}
        <button
          onClick={() => setShow(false)}
          className="absolute top-2 right-3 z-10 text-3xl font-bold cursor-pointer text-black hover:text-red-400"
          aria-label="Close popup banner"
        >
          ×
        </button>

        {/* Rendering First Image Only */}
        <div className="relative w-full aspect-[4/4]">
          <Image
            src={popUpData.image}
            alt="Popup Banner"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
};

export default PopUpBanner;
