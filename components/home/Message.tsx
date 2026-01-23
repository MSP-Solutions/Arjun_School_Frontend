"use client";
import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

interface Message {
  name: string;
  title: string;
  quote: string;
  imageSrc: string;
}

const Message: Message[] = [
  {
    name: 'Mrs. Yashodhara Pant',
    title: 'Founder Trustee',
    quote: 'I am honored and privileged to use this platform to convey our commitment to serving, promoting, and nurturing the boundless potential of your children...',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    name: 'Badal Pradhan',
    title: 'Principal',
    quote: 'I would like to welcome one and all to LRI, an institution where education transcends traditional boundaries with a mission to nurture well-rounded in...',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    name: 'Mrs. Yashodhara Pant',
    title: 'Founder Trustee',
    quote: 'I am honored and privileged to use this platform to convey our commitment to serving, promoting, and nurturing the boundless potential of your children...',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    name: 'Badal Pradhan',
    title: 'Principal',
    quote: 'I would like to welcome one and all to LRI, an institution where education transcends traditional boundaries with a mission to nurture well-rounded in...',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    name: 'Mrs. Yashodhara Pant',
    title: 'Founder Trustee',
    quote: 'I am honored and privileged to use this platform to convey our commitment to serving, promoting, and nurturing the boundless potential of your children...',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    name: 'Badal Pradhan',
    title: 'Principal',
    quote: 'I would like to welcome one and all to LRI, an institution where education transcends traditional boundaries with a mission to nurture well-rounded in...',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    name: 'Mrs. Yashodhara Pant',
    title: 'Founder Trustee',
    quote: 'I am honored and privileged to use this platform to convey our commitment to serving, promoting, and nurturing the boundless potential of your children...',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    name: 'Badal Pradhan',
    title: 'Principal',
    quote: 'I would like to welcome one and all to LRI, an institution where education transcends traditional boundaries with a mission to nurture well-rounded in...',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80',
  },
  // Add more testimonials here if needed to test the carousel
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
        <h2 className="text-h2 text-white font-bold text-center mb-8">Our Message</h2>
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
            bulletClass: 'swiper-pagination-bullet bg-green-500',
            bulletActiveClass: 'swiper-pagination-bullet-active bg-purple-500',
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
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="text-purple-600 font-semibold text-lg">{testimonial.name}</h3>
                    <p className="text-gray-500 text-sm">{testimonial.title}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-base mb-4">{testimonial.quote}</p>
                <a href="#" className="text-blue-500 hover:underline text-sm">Learn More →</a>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default MessageSection;