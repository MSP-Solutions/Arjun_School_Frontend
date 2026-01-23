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

interface Partner {
  name: string;
  title: string;
  quote: string;
  imageSrc: string;
}

const partners: Partner[] = [
  {
    name: "Nitu Shah Budathoki",
    title: "Parent, LRI School",
    quote:
      "Its a wonderful school. The students get different facilities in L.R.I school.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Mrs. Yashodhara Pant",
    title: "Founder Trustee",
    quote:
      "I am honored and privileged to use this platform to convey our commitment.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Badal Pradhan",
    title: "Principal",
    quote:
      "I would like to welcome one and all to LRI, an institution where education transcends.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Nitu Shah Budathoki",
    title: "Parent, LRI School",
    quote:
      "Its a wonderful school. The students get different facilities in L.R.I school.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Mrs. Yashodhara Pant",
    title: "Founder Trustee",
    quote:
      "I am honored and privileged to use this platform to convey our commitment.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Badal Pradhan",
    title: "Principal",
    quote:
      "I would like to welcome one and all to LRI, an institution where education transcends.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Nitu Shah Budathoki",
    title: "Parent, LRI School",
    quote:
      "Its a wonderful school. The students get different facilities in L.R.I school.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Mrs. Yashodhara Pant",
    title: "Founder Trustee",
    quote:
      "I am honored and privileged to use this platform to convey our commitment.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Badal Pradhan",
    title: "Principal",
    quote:
      "I would like to welcome one and all to LRI, an institution where education transcends.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  // repeat as needed
];

const PartnerSection: React.FC = () => {
  return (
    <Container className="bg-gray-50">
      <div className="py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm text-secondary font-medium mb-2">
            OUR PARTNERS
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            International Collaboration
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
            {partners.map((partner, index) => (
              <SwiperSlide key={index}>
                <div className="flex flex-col items-center text-center px-4 mb-10">
                  <Image
                    src={partner.imageSrc}
                    alt={partner.name}
                    width={120}
                    height={120}
                    className="h-32 w-32 object-cover rounded-md"
                  />
                  <h3 className="mt-3 text-sm font-semibold text-gray-800">
                    {partner.name}
                  </h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </Container>
  );
};

export default PartnerSection;
