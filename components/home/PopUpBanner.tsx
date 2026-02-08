"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { axiosInstance } from "@/utils/axiosinstance";
import { Skeleton } from "../ui/skeleton";

interface PopUpData {
  id: number;
  image: string;
}

const PopUpBanner: React.FC = () => {
  const [show, setShow] = useState(true);
  const [popUpData, setPopUpData] = useState<PopUpData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    axiosInstance
      .get("/api/notice")
      .then(res => {
        // Take ONLY the first item
        if (Array.isArray(res.data) && res.data.length > 0) {
          setPopUpData(res.data[0]);
        }
      })
      .catch(err => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });

    const timer = setTimeout(() => {
      setShow(true);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  //  Lock background scroll
  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [show]);

  if (!show || !popUpData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="relative w-full max-w-lg rounded-lg overflow-hidden shadow-xl">
        {/* Close Button */}
        <button
          onClick={() => setShow(false)}
          className="absolute top-2 right-3 z-10 text-3xl font-bold  cursor-pointer text-black hover:text-red-400"
        >
          ×
        </button>

        {/* Rendering First Image Only */}
        {loading ? (
          <div>
            <Skeleton className="bg-gray-200 aspect-[4/4]" />{" "}
          </div>
        ) : popUpData.image ? (
          <div className="relative w-full aspect-[4/4]">
            <Image
              src={popUpData.image ?? "/placeholder.png"}
              alt="Popup Banner"
              fill
              className="object-cover"
              priority
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default PopUpBanner;
