"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import Container from "../sheared/Container";
import { Button } from "../ui/button";
import useEvents from "@/hooks/events";
import { ProjectCardSkeleton } from "../Loading/user/ProjectLoading";
import { useRouter } from "next/navigation";

const OurProjects: React.FC = () => {
  const prevRef = useRef<HTMLDivElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);
  const [swiperInstance, setSwiperInstance] = useState<any>(null);

  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      // Assign navigation elements after refs exist
      // swiperInstance.params.navigation.prevEl = prevRef.current;
      // swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);
  
  const router = useRouter();

  const { eventsData, selectedEvent, setSelectedEvent, loading } = useEvents();

  return (
    <Container>
      <div className="text-center mb-8 flex items-center justify-between">
        <h2 className="text-h2 font-bold text-primary border-b-2 border-primary sm:pb-2 pb-1">
          Our Projects
        </h2>
        <Button onClick={()=> router.push("/events-&-projects") } className="sm:px-8 sm:py-4 hover:bg-primary/90 ">
          View All Projects
        </Button>
      </div>
      <div className="w-full mx-auto py-10 relative">
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          speed={1000}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
          }}
          onSwiper={setSwiperInstance} // store the swiper instance
        >
          {loading ? (
            <div className="flex gap-4 ">
              {Array.from({ length: 2 }).map((_, index) => {
                return <ProjectCardSkeleton key={index} />;
              })}
            </div>
          ) : (
            eventsData.map((project, index) => (
              <SwiperSlide key={index}>
                <div
                  className="w-full h-64 md:h-96 rounded-lg shadow-lg 
             bg-cover bg-center 
             flex flex-col justify-end 
             p-4 text-white"
                  style={{
                    backgroundImage: `linear-gradient(
      to top,
      rgba(0,0,0,0.6),
      rgba(0,0,0,0.2)
    ), url(${project.files?.[0] || "/placeholder.png"})`,
                  }}
                >
                  <p className="text-h3 font-semibold">{project.title}</p>
                  <p
                    className="text-sm line-clamp-2 wrap-break-word "
                    dangerouslySetInnerHTML={{ __html: project.description }}
                  />
                </div>
              </SwiperSlide>
            ))
          )}
        </Swiper>

        {/* Custom Navigation */}
        <div
          ref={prevRef}
          className="absolute top-1/2 left-2 transform -translate-y-1/2 z-10 text-white text-3xl cursor-pointer select-none"
        >
          &#10094;
        </div>
        <div
          ref={nextRef}
          className="absolute top-1/2 right-2 transform -translate-y-1/2 z-10 text-white text-3xl cursor-pointer select-none"
        >
          &#10095;
        </div>
      </div>
    </Container>
  );
};

export default OurProjects;
