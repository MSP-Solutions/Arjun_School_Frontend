"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import Container from "../sheared/Container";

const AlumniSection: React.FC = () => {
  return (
    <Container className="bg-gray-50">
      <div className="py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm text-secondary font-medium mb-2">OUR ALUMNI</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Alumni Community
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
            <SwiperSlide>
              <div className="flex flex-col items-center text-center px-4 mb-10">
                <Image
                  src="/alumniImage.png"
                  alt="Arjun Boarding School alumni community"
                  width={320}
                  height={220}
                  className="h-44 w-full max-w-sm object-cover rounded-md"
                />
                <h3 className="mt-3 text-sm font-semibold text-gray-800">
                  Arjun Boarding School Alumni
                </h3>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </Container>
  );
};

export default AlumniSection;
