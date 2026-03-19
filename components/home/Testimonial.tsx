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
    name: "Mr. Dan Bahadur K.C.",
    title: "Principal, Arjun Boarding School",
    quote:
      "Welcome to Arjun Boarding School, where education goes beyond textbooks. Our goal is to nurture well-rounded individuals by fostering curiosity, confidence, and compassion, preparing our students to face the future with integrity and purpose.",
    imageSrc: "/team/danBahadur.png",
  },
  {
    name: "Mr. Vivek Panthi",
    title: "Vice Principal, Arjun Boarding School",
    quote:
      "At Arjun Boarding School, we focus on creating a disciplined yet caring learning environment. Our teachers work closely with students to support academic excellence, moral values, and overall personal growth. It is rewarding to see our students become confident and responsible learners.",
    imageSrc: "/team/vivekPanthi.jpeg",
  },
  {
    name: "Mr. Surya Bahadur K.C.",
    title: "Board Member & Shareholder, Arjun Boarding School",
    quote:
      "Arjun Boarding School is guided by strong values, clear vision, and a commitment to quality education. The institution continuously works toward maintaining high academic standards while ensuring a safe and supportive environment for every student.",
    imageSrc: "/team/suryaB.jpeg",
  },
  {
    name: "Mr. Dilli Raj Bhusal",
    title: "Co-Founder, Arjun Boarding School",
    quote:
      "From the very beginning, our vision has been to provide holistic education that balances academics, character building, and life skills. At Arjun Boarding School, we believe every child deserves guidance, encouragement, and opportunities to discover their true potential.",
    imageSrc: "/team/dilliRajBhusal.png",
  },
  {
    name: "Mr. Roshan Bhusal",
    title: "Parent, Arjun Boarding School",
    quote:
      "As a parent, I am grateful for the care and dedication shown by the teachers at Arjun Boarding School. My child feels safe, motivated, and eager to learn every day. The school has played a vital role in building confidence and positive values.",
    imageSrc: "/team/roshan.png",
  },
  {
    name: "Mr. Susan Shrestha",
    title: "Parent, Arjun Boarding School",
    quote:
      "Arjun Boarding School has provided my child with a supportive and encouraging learning environment. The teachers genuinely care about student progress, and I have seen noticeable growth in my child’s confidence, discipline, and love for learning.",
    imageSrc: "/team/susan.png",
  },

  {
    name: "Mr. Mahendra Thapa",
    title: "Parent, Arjun Boarding School",
    quote:
      "Since enrolling my child at Arjun Boarding School, I have noticed a positive change in both academics and behavior. The teachers are supportive, attentive, and always communicate with parents. I feel confident knowing my child is learning in a safe, disciplined, and caring environment.",
    imageSrc: "/logo.png",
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
