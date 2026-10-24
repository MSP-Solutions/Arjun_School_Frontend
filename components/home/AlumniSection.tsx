"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import Container from "../sheared/Container";
import { AlumniData } from "@/types/aumni";
import { axiosInstance } from "@/utils/axiosinstance";
import { Skeleton } from "../ui/skeleton";

const AlumniSection: React.FC = () => {
  const [ourAlumni, setOurAlumni] = useState<AlumniData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    axiosInstance
      .get("/api/alumni")
      .then(res => {
        const alumniList =
          res.data?.alumni ||
          (Array.isArray(res.data) ? res.data : []);
        setOurAlumni(Array.isArray(alumniList) ? alumniList : []);
      })
      .catch(err => {
        console.error("Failed to fetch alumni:", err);
        setOurAlumni([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (!loading && (!ourAlumni || ourAlumni.length === 0)) {
    return null;
  }

  return (
    <Container className="bg-gray-50">
      <div className="py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm text-secondary font-medium mb-2">OUR ALUMNI</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Meet Our Successful Alumni
          </h2>
        </div>

        {/* Swiper */}
        <div className="max-w-7xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination]}
            loop
            spaceBetween={24}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass:
                "swiper-pagination-bullet w-3 h-3 rounded-full bg-gray-300 mx-1",
              bulletActiveClass:
                "swiper-pagination-bullet-active bg-yellow-700",
            }}
            breakpoints={{
              0: {
                slidesPerView: 2, // mobile
              },
              640: {
                slidesPerView: 4, // tablet
              },
              1024: {
                slidesPerView: 6, // large screens
              },
            }}
          >
            {loading
              ? Array.from({ length: 8 }).map((_, index) => (
                  <SwiperSlide key={index}>
                    <Skeleton className="bg-gray-300 h-[180px]" />
                  </SwiperSlide>
                ))
              : ourAlumni.length > 0
                ? ourAlumni.map((alumni, index) => (
                    <SwiperSlide key={index}>
                      <div className="flex flex-col items-center text-center px-4 mb-10">
                        <Image
                          src={alumni.image ?? "/PlaceholderPerson.png"}
                          alt={alumni.name ?? "Alumni"}
                          width={120}
                          height={120}
                          className="h-32 w-32 object-cover rounded-md"
                        />
                        <h3 className="mt-3 text-sm font-semibold text-gray-800">
                          {alumni.name}
                        </h3>
                      </div>
                    </SwiperSlide>
                  ))
                : null}
          </Swiper>
        </div>
      </div>
    </Container>
  );
};

export default AlumniSection;
