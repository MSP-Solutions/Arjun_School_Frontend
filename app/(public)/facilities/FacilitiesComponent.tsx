"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Import required modules
import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper/modules';
import Container from '@/components/sheared/Container';

interface facilities {
  title: string;
  description: string;
  fullDescription: string;
  images: string[];
  icon: string;
}

const FacilitiesComponent: React.FC = () => {
 const facilitiesData = [
  {
    image:
      "/facilities/library.png",
    title: "Library",
    description:
      "A well-stocked library with books, journals, and digital resources to support students’ learning and research.",
  },
  {
    image:
      "/facilities/computerLab.png",
    title: "Computer Lab",
    description:
      "State-of-the-art computer lab with modern PCs, internet access, and software to enhance digital literacy and coding skills.",
  },
  {
    image:
      "/facilities/scienceLab.png",
    title: "Science Lab",
    description:
      "Fully-equipped physics, chemistry, and biology labs for hands-on experiments and practical learning.",
  },
  {
    image:
      "/facilities/playGround.png",
    title: "Playground",
    description:
      "Spacious playground for sports, games, and physical education activities, encouraging fitness and teamwork.",
  },
  {
    image:
      "/facilities/music&art.png",
    title: "Music & Arts Room",
    description:
      "Dedicated room for music, art, and creative activities to nurture students’ talents and creativity.",
  },
  {
    image:
      "/facilities/cafeteria.png",
    title: "Cafeteria",
    description:
      "Clean and hygienic cafeteria providing healthy meals and snacks for students and staff.",
  },
];

  const [selectedfacilities, setSelectedfacilities] = useState<facilities | null>(null);

  const openModal = (facilities: facilities) => {
    setSelectedfacilities(facilities);
  };

  const closeModal = () => {
    setSelectedfacilities(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] md:h-[300px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://static.vecteezy.com/system/resources/previews/005/964/663/non_2x/welcome-back-to-school-background-template-school-supplies-on-blue-background-vector.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0"></div>
        {/* Content */}
        <div className="relative z-10 flex flex-col gap-2 items-center justify-center h-full text-white text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold">Facilities</h2>
          <div className="flex items-center justify-center text-white text-center px-4">
            <Link className="text-lg text-white hover:text-secondary" href={"/"}>
              Home
            </Link>
            <h2 className="text-lg text-white pl-1.5"> / Facilities</h2>
          </div>
          <div className="relative max-w-7xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in">
              Discover Our World-Class Facilities
            </h1>
          </div>
        </div>
      </section>
      {/* Facilities Grid Section */}
      <Container  className="py-16 px-4 md:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            All Our Facilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
            {facilitiesData.map((facilities, index) => (
              <div
                key={index}
                className="bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
              >
                <div className="relative h-48">
                  <Image
                    src={facilities.image} // Show first image in card
                    alt={facilities.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                  />
                  {/* <button
                    onClick={() => openModal(facilities)}
                    className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-lg font-semibold hover:bg-primary/60 transition duration-300 text-sm cursor-pointer"
                    aria-label={`Read more about ${facilities.title}`}
                  >
                    Read More
                  </button> */}
                </div>
                <div className="p-6">
                  {/* <div className="text-4xl mb-4">{facilities.icon}</div> */}
                  <h3 className="text-xl font-semibold mb-2 text-primary">{facilities.title}</h3>
                  <p className="text-small mb-4">{facilities.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
      {/* Modal for facilities Details */}
      {/* {selectedfacilities && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={closeModal} // Close on overlay click
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-lg max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto relative scrollbar-thin"
            onClick={(e) => e.stopPropagation()} // Prevent close on content click
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              aria-label="Close modal"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-4 text-primary">{selectedfacilities?.title}</h2>
            <Swiper
              cssMode={true}
              navigation={true}
              pagination={true}
              mousewheel={true}
              keyboard={true}
              modules={[Navigation, Pagination, Mousewheel, Keyboard]}
              className="mySwiper mb-4"
            >
              {selectedfacilities?.images?.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <div className="relative h-52 w-full">
                    <Image
                      src={img}
                      alt={`${selectedfacilities?.title} image ${idx + 1}`}
                      fill
                      className="object-cover rounded-lg"
                      loading="lazy"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <p className="text-small mb-6">{selectedfacilities?.fullDescription}</p>
            
          </div>
        </div>
      )} */}
    </div>
  );
};

export default FacilitiesComponent;