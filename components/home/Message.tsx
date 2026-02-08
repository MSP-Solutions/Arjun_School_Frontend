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
    name: "Mr. Dhan Bahadur K.C",
    title: "Principal & Founder",
    quote:
      "As the Principal and Founder of Arjun Boarding School, my greatest pride is watching our students grow not only academically, but also as kind, confident, and responsible individuals. We are committed to creating a safe, disciplined, and nurturing environment where every child is encouraged to discover their strengths and achieve their full potential.",
    imageSrc: "/team/danBahadur.png",
  },
  {
    name: "Mr. Dilli Raj Bhusal",
    title: "Co-Founder",
    quote:
      "Our vision at Arjun Boarding School has always been to provide holistic education that balances strong academics with character building, creativity, and life skills. We believe every child is unique, and our role as educators is to guide, support, and inspire them on their learning journey.",
    imageSrc: "/team/dilliRajbhusal.png",
  },
  {
    name: "Vivek Panthi",
    title: "Vice Principal",
    quote:
      "Choosing Arjun Boarding School for my child has been one of the best decisions for our family. The teachers are caring, disciplined, and deeply committed to student growth. I’ve seen remarkable improvement in my child’s confidence, learning habits, and overall attitude toward education.",
    imageSrc: "/team/vivekPanthi.jpeg",
  },
  {
    name: "Mr. Surya Bahadur Sen",
    title: "Board Member & Shareholder",
    quote:
      "Arjun Boarding School stands out for its strong values, dedicated faculty, and clear educational vision. The school continuously strives for excellence while maintaining a nurturing atmosphere that supports both academic success and personal development of students.",
    imageSrc: "/logo.png",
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
