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

interface Facility {
  title: string;
  description: string;
  fullDescription: string;
  images: string[];
  icon: string;
}

const FacilitiesComponent: React.FC = () => {
  // Expanded sample data with multiple images and full descriptions
  const facilities: Facility[] = [
    {
      title: 'Swimming Pool',
      description: 'Olympic-sized pool with heated water, lounge areas, and lifeguard supervision for safe relaxation.',
      fullDescription: 'Our Olympic-sized swimming pool is perfect for both casual swims and serious training. It features heated water year-round, spacious lounge areas with comfortable seating, and professional lifeguard supervision. Additional amenities include changing rooms, showers, and poolside snacks. Ideal for families, athletes, and anyone looking to unwind.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
      ],
      icon: '🏊‍♂️',
    },
    {
      title: 'Gym & Fitness Center',
      description: 'State-of-the-art equipment, personal trainers, group classes, and cardio zones for all fitness levels.',
      fullDescription: 'Our gym is equipped with the latest fitness machines, free weights, and cardio equipment. Certified personal trainers are available for one-on-one sessions, and we offer a variety of group classes including HIIT, yoga, and spin. Separate zones for strength training and cardio ensure a focused workout experience for beginners to advanced users.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
      ],
      icon: '🏋️‍♂️',
    },
    {
      title: 'Spa & Wellness',
      description: 'Rejuvenating treatments, saunas, steam rooms, yoga sessions, and meditation areas for ultimate wellness.',
      fullDescription: 'Indulge in our spa with a range of treatments like massages, facials, and body wraps. Relax in our saunas and steam rooms, join guided yoga and meditation sessions, or unwind in dedicated quiet zones. Our wellness center focuses on holistic health, offering nutrition consultations and aromatherapy options.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://example.com/spa-image2.jpg',
        'https://example.com/spa-image3.jpg',
      ],
      icon: '🧖‍♀️',
    },
    {
      title: 'Conference Rooms',
      description: 'Modern meeting spaces with AV technology, high-speed Wi-Fi, and catering options for business events.',
      fullDescription: 'Our conference rooms are designed for productivity, featuring state-of-the-art audiovisual equipment, high-speed Wi-Fi, and flexible seating arrangements. Catering services are available for meetings, seminars, or corporate events. Bookable by the hour or day, with support staff on hand.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://example.com/conf-image2.jpg',
        'https://example.com/conf-image3.jpg',
      ],
      icon: '💼',
    },
    {
      title: 'Restaurant & Dining',
      description: 'Gourmet cuisine, indoor/outdoor seating, bar, and special dietary options for memorable dining experiences.',
      fullDescription: 'Enjoy gourmet dishes prepared by top chefs using fresh, local ingredients. Our restaurant offers indoor and outdoor seating, a full bar with signature cocktails, and menus accommodating vegan, gluten-free, and other dietary needs. Perfect for casual meals or special occasions.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://example.com/rest-image2.jpg',
        'https://example.com/rest-image3.jpg',
      ],
      icon: '🍽️',
    },
    {
      title: 'Library & Lounge',
      description: 'Quiet reading spaces, comfortable lounges, workspaces, and coffee stations for productivity or leisure.',
      fullDescription: 'Our library boasts a vast collection of books, magazines, and digital resources. Cozy lounges with fireplaces, dedicated workspaces with charging ports, and self-serve coffee stations make it ideal for studying, working, or relaxing. High-speed internet and printing services available.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://example.com/lib-image2.jpg',
        'https://example.com/lib-image3.jpg',
      ],
      icon: '📚',
    },
    {
      title: 'Parking Facilities',
      description: 'Ample secure parking with valet service, EV charging stations, and easy access to the main building.',
      fullDescription: 'Secure parking lot with 24/7 surveillance, valet service for convenience, and multiple EV charging stations. Direct access to the main building via covered walkways. Ample spaces for cars, bikes, and oversized vehicles, with handicap-accessible spots.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://example.com/park-image2.jpg',
        'https://example.com/park-image3.jpg',
      ],
      icon: '🅿️',
    },
    {
      title: 'Kids Play Area',
      description: 'Safe, supervised playground with indoor/outdoor activities, games, and educational toys for children.',
      fullDescription: 'Designed for kids aged 2-12, our play area includes safe playground equipment, indoor games rooms, and outdoor adventure zones. Supervised by trained staff, with educational toys and activities promoting learning through play. Parents can relax nearby with seating and Wi-Fi.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://example.com/kids-image2.jpg',
        'https://example.com/kids-image3.jpg',
      ],
      icon: '👨‍👩‍👧‍👦',
    },
    {
      title: 'Sports Courts',
      description: 'Tennis, basketball, and multi-purpose courts with equipment rental and coaching available.',
      fullDescription: 'Professional-grade tennis, basketball, and multi-purpose courts available for reservation. Equipment rental includes rackets, balls, and nets. Coaching sessions for all ages and skill levels. Floodlights for evening play and spectator seating for events.',
      images: [
        'https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg',
        'https://example.com/sports-image2.jpg',
        'https://example.com/sports-image3.jpg',
      ],
      icon: '🏀',
    },
  ];

  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  const openModal = (facility: Facility) => {
    setSelectedFacility(facility);
  };

  const closeModal = () => {
    setSelectedFacility(null);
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <div
                key={index}
                className="bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
              >
                <div className="relative h-48">
                  <Image
                    src={facility.images[0]} // Show first image in card
                    alt={facility.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading="lazy"
                  />
                  {/* Read More button at top right */}
                  <button
                    onClick={() => openModal(facility)}
                    className="absolute top-2 right-2 bg-primary text-white px-3 py-1 rounded-lg font-semibold hover:bg-primary/60 transition duration-300 text-sm cursor-pointer"
                    aria-label={`Read more about ${facility.title}`}
                  >
                    Read More
                  </button>
                </div>
                <div className="p-6">
                  <div className="text-4xl mb-4">{facility.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-primary">{facility.title}</h3>
                  <p className="text-small mb-4">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
      {/* Modal for Facility Details */}
      {selectedFacility && (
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
            <h2 className="text-2xl font-bold mb-4 text-primary">{selectedFacility?.title}</h2>
            <Swiper
              cssMode={true}
              navigation={true}
              pagination={true}
              mousewheel={true}
              keyboard={true}
              modules={[Navigation, Pagination, Mousewheel, Keyboard]}
              className="mySwiper mb-4"
            >
              {selectedFacility?.images?.map((img, idx) => (
                <SwiperSlide key={idx}>
                  <div className="relative h-52 w-full">
                    <Image
                      src={img}
                      alt={`${selectedFacility?.title} image ${idx + 1}`}
                      fill
                      className="object-cover rounded-lg"
                      loading="lazy"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <p className="text-small mb-6">{selectedFacility?.fullDescription}</p>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default FacilitiesComponent;