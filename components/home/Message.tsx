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
    quote: 'It fills my heart with joy to see our students grow into confident, compassionate, and curious individuals. Our mission has always been to nurture every child’s potential and provide a safe, inspiring environment for learning at Arjun Boarding School.',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-woman-standing-against-plain-background_23-2148213406.jpg',
  },
  {
    name: 'Mr. Badal Pradhan',
    title: 'Principal',
    quote: 'At Arjun Boarding School, we focus on holistic education—balancing academics, creativity, and character development. Every child here is encouraged to explore, question, and excel in their own unique way.',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-man-standing-against-plain-background_23-2148213406.jpg',
  },
  {
    name: 'Mrs. Anita Sharma',
    title: 'Parent',
    quote: 'I am so grateful to the teachers and staff at Arjun Boarding School. My child feels motivated every day and enjoys coming to school. The dedication and care they provide is truly remarkable.',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-woman-outdoors_23-2148213406.jpg',
  },
  {
    name: 'Mr. Suresh Thapa',
    title: 'Parent',
    quote: 'Arjun Boarding School has created a learning environment that inspires curiosity and creativity. My child has developed confidence and a love for learning that I couldn’t have imagined.',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-man-outdoors_23-2148213406.jpg',
  },
  {
    name: 'Ms. Rekha Joshi',
    title: 'Alumni',
    quote: 'I am proud to be an alumna of Arjun Boarding School. The guidance and support I received here shaped not only my academics but also my values and aspirations. It truly is a school that prepares students for life.',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-confident-woman_23-2148213406.jpg',
  },
  {
    name: 'Mr. Rajesh Koirala',
    title: 'Teacher',
    quote: 'Teaching at Arjun Boarding School is a rewarding experience. The students are eager to learn, the environment is collaborative, and every day brings new opportunities to make a positive impact.',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-man-standing_23-2148213406.jpg',
  },
  {
    name: 'Mrs. Yashodhara Pant',
    title: 'Founder Trustee',
    quote: 'Our commitment is to provide excellence in education and create a community where children can thrive academically, socially, and emotionally at Arjun Boarding School. Seeing their progress is our greatest reward.',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-charming-woman-standing-against-plain-background_23-2148213406.jpg',
  },
  {
    name: 'Mr. Badal Pradhan',
    title: 'Principal',
    quote: 'Education at Arjun Boarding School is about more than textbooks; it’s about nurturing a mindset of curiosity, responsibility, and compassion. We take pride in every student’s journey.',
    imageSrc: 'https://img.freepik.com/free-photo/portrait-smiling-man-standing-against-plain-background_23-2148213406.jpg',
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