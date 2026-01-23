"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import Container from "../sheared/Container";
import { SiComma } from "react-icons/si";

interface Testimonial {
  name: string;
  title: string;
  quote: string;
  imageSrc: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Nitu Shah Budathoki",
    title: "Parent, LRI School",
    quote:
      "Its a wonderful school. The students get different facilities in L.R.I school. The students get to know different knowledge and gain moral.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s", // Replace with your actual image path
  },
  {
    name: "Mrs. Yashodhara Pant",
    title: "Founder Trustee",
    quote:
      "I am honored and privileged to use this platform to convey our commitment to serving, promoting, and nurturing the boundless potential of your children...",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Badal Pradhan",
    title: "Principal",
    quote:
      "I would like to welcome one and all to LRI, an institution where education transcends traditional boundaries with a mission to nurture well-rounded individuals...",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
];

const TestimonialSection: React.FC = () => {
  return (
    <Container className="bg-gray-50">
      <div className="py-12 ">
      <div className="text-center mb-12">
        <p className="text-small text-secondary font-medium mb-2">
          LATEST TESTIMONIALS
        </p>
        <h2 className="text-h2 md:text-4xl font-bold text-gray-800">
          Feedback From LRI Family
        </h2>
      </div>

      <div className="max-w-3xl mx-auto">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{
            clickable: true,
            bulletClass:
              "swiper-pagination-bullet w-3 h-3 rounded-full bg-gray-300 mx-1",
            bulletActiveClass:
              "swiper-pagination-bullet-active bg-yellow-700 w-3 h-3 rounded-full",
          }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center text-center px-4 pb-10">
                <Image
                  src={testimonial.imageSrc}
                  alt={testimonial.name}
                  width={100}
                  height={100}
                  className="rounded-full mb-6 h-20 w-20 object-cover"
                />
                <p className="text-gray-500 italic text-lg mb-6">
                  {testimonial.quote}
                </p>
                <div>
                  <h3 className="text-gray-800 font-semibold text-lg">
                    {testimonial.name}
                  </h3>
                  <p className="text-secondary text-sm">{testimonial.title}</p>
                </div>
                <div className="flex">
                 <SiComma className="text-primary text-4xl mt-4" /> 
                 <SiComma className="text-primary text-4xl mt-4" /> 
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
    </Container>
  );
};

export default TestimonialSection;
