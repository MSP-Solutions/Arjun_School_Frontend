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
    title: "Parent, Arjun Boarding School",
    quote:
      "Arjun Boarding School is truly wonderful. My child enjoys a variety of facilities and learns so much every day. The school encourages moral values and broadens their knowledge in meaningful ways.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Mrs. Yashodhara Pant",
    title: "Founder Trustee",
    quote:
      "It is an honor to guide and support our students at Arjun Boarding School. We are committed to nurturing every child’s potential and fostering a safe, inspiring environment for learning and growth.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Mr. Badal Pradhan",
    title: "Principal",
    quote:
      "Welcome to Arjun Boarding School, where education goes beyond textbooks. We aim to develop well-rounded individuals with curiosity, confidence, and compassion, preparing them for a bright future.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYv-qZFL7Svj6edQQ9FXORZnbsBb4080JFiQ&s",
  },
  {
    name: "Mrs. Anita Sharma",
    title: "Parent, Arjun Boarding School",
    quote:
      "The teachers and staff at Arjun Boarding School truly care about each child. My daughter has developed confidence, curiosity, and a love for learning that I never imagined.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0zC6SakjzU8k4v0N78d6aL54qMNZg1h4F3w&s",
  },
  {
    name: "Mr. Suresh Thapa",
    title: "Parent, Arjun Boarding School",
    quote:
      "Arjun Boarding School has created a nurturing environment where students excel academically while learning values and responsibility. I am grateful for the dedication of the staff.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzLzFdZx0nCpl7R_hNfS2vPR-WBLuJXpVaqA&s",
  },
  {
    name: "Ms. Rekha Joshi",
    title: "Alumni",
    quote:
      "I am proud to be an alumna of Arjun Boarding School. The guidance I received here shaped my academic journey and instilled in me discipline, curiosity, and compassion.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkM0H-0n5ZL7hzG1lHZhUv7eTL8v_EYxW4SQ&s",
  },
  {
    name: "Mr. Rajesh Koirala",
    title: "Teacher, Arjun Boarding School",
    quote:
      "Teaching at Arjun Boarding School is a rewarding experience. The students are motivated and eager to learn, making every day fulfilling as an educator.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzT7k-K1OqY1jz6b6zq6dO1XYM0f5TqvYxRQ&s",
  },
  {
    name: "Mrs. Sunita Gurung",
    title: "Parent, Arjun Boarding School",
    quote:
      "Arjun Boarding School goes above and beyond in supporting each child’s growth. The school’s focus on academics, ethics, and creativity makes it an ideal environment for learning.",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8vB0TkHhRt6hVgXh6T2XU4gKpqlQl3KAbAA&s",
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
          <h2 className="text-h3 font-bold text-gray-800">
            Arjun Boarding School Family Feedback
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
                    <p className="text-secondary text-sm">
                      {testimonial.title}
                    </p>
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
