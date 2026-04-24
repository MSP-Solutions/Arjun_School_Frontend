"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

interface Message {
  name: string;
  title: string;
  quote: string;
  imageSrc: string;
}

const Message: Message[] = [
  {
    name: "Mr. Dan Bahadur K.C.",
    title: "Principal & Founder",
    quote:
      "As the Principal and Founder of Arjun Boarding School, my greatest satisfaction comes from seeing our students develop academically, socially, and morally. Our mission is to provide a safe, disciplined, and nurturing environment where every child is empowered to explore their abilities and achieve their fullest potential.",
    imageSrc: "/team/danBahadur.png",
  },
  // {
  //   // name: "Mr. Dilli Raj Bhusal",
  //   name: "Mr. Balkrishna Bhusal",
  //   title: "Co-Founder",
  //   quote:
  //     "Our vision has always been to offer holistic education that blends academic excellence with character development, creativity, and practical life skills. We believe every child is unique, and our responsibility is to guide, inspire, and support them throughout their learning journey.",
  //   imageSrc: "/team/dilliRajbhusal.png",
  // },
  {
    name: "Mr. Dilli Raj Bhusal",
    title: "Board of Director",
    quote:
      "Our vision has always been to offer holistic education that blends academic excellence with character development, creativity, and practical life skills. We believe every child is unique, and our responsibility is to guide, inspire, and support them throughout their learning journey.",
    imageSrc: "/team/dilliRajBhusal.png",
  },
  {
    name: "Vivek Panthi",
    title: "Vice Principal",
    quote:
      "At Arjun Boarding Secondary School, we focus on building a learning culture that encourages curiosity, discipline, and confidence. We work closely with both students and parents to ensure that each child receives the guidance, motivation, and support needed for continuous growth.",
    imageSrc: "/team/vivekPanthi.jpeg",
  },
  {
    name: "Mr. Surya Bahadur K.C.",
    title: "Board of Director",
    quote:
      "Arjun Boarding Secondary School reflects a strong commitment to quality education, ethical values, and long-term student development. The institution’s dedication to academic standards and student well-being makes it a trusted choice for families and the community.",
    imageSrc: "/team/suryaB.jpeg",
  },
];


const MessageSection: React.FC = () => {
  return (
    <div className=" relative overflow-hidden min-h-screen">
      {/* Background image */}
      <div className="relative h-64 md:h-80">
        <Image
          src="https://www.lrischool.edu.np/assets/uploads/media-uploader/sms-banner1691574671.webp"
          alt="Background Banner"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Globe icon - positioned absolutely */}
      <div className="absolute right-10 top-20 hidden md:block">
        <Image
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTArSmjV-TW2btwQJoRvVHHOCu4vZAc3d-AXw&s"
          alt="Globe"
          width={100}
          height={100}
        />
      </div>

      {/* Testimonials container - positioned to overlap the background */}
      <div className="relative container mx-auto px-4 -mt-32 md:-mt-48 max-w-2xl md:max-w-5xl pb-16">
        <p className="text-white text-center sm:mb-4 mb-2">School Management</p>
        <h2 className="text-h2 text-white font-bold text-center mb-8">
          Our Message
        </h2>
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          slidesPerGroup={1}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            bulletClass: "swiper-pagination-bullet bg-green-500",
            bulletActiveClass: "swiper-pagination-bullet-active bg-purple-500",
          }}
          breakpoints={{
            1024: {
              slidesPerView: 2,
              slidesPerGroup: 1,
              spaceBetween: 30,
            },
          }}
          className="mySwiper"
        >
          {Message.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-start mx-auto max-w-md mb-12">
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    src={testimonial.imageSrc}
                    alt={testimonial.name}
                    width={80}
                    height={80}
                    className="rounded-full max-h-20 object-cover"
                  />
                  <div>
                    <h3 className="text-purple-600 font-semibold text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-gray-500 text-sm">{testimonial.title}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-base mb-4">
                  {testimonial.quote}
                </p>
                {/* <a href="#" className="text-blue-500 hover:underline text-sm">Learn More →</a> */}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default MessageSection;
