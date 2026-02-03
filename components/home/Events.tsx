"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// New modular imports in Swiper 12
import { Autoplay, Pagination, Navigation } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Container from "../sheared/Container";
import { EventData } from "@/types/events";
import { axiosInstance } from "@/utils/axiosinstance";
import { format } from "date-fns";
import { EventListSkeleton } from "../Loading/user/EventsLoadingPage";
import { useRouter } from "next/navigation";

const EventsPage: React.FC = () => {
  const [eventsData, setEventsData] = useState<EventData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const fetchEvents = () => {
      axiosInstance
        .get("/api/events")
        .then(res => {
          setEventsData(res?.data?.events);
          setLoading(false);
        })
        .then(err => {
          console.log(err);
          setLoading(false);
        });
    };
    fetchEvents();
  }, []);
  return (
    <Container>
      <div className="font-sans bg-white m-0 p-5">
        <div className="flex justify-between items-center sm:mb-14 mb-8 ">
          <h1 className="text-2xl font-bold text-black border-b-2 border-blue-400 pb-1.5 m-0">
            Events
          </h1>
          <button
            className="bg-primary hover:bg-primary/90 text-white rounded-full py-2 sm:px-8 px-4 text-sm cursor-pointer"
            onClick={() => router.push("/events-&-projects")}
          >
            View All
          </button>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          className="py-4 "
        >
          {loading
            ? Array.from({ length: 2 }).map((_, index) => {
                return (
                  <SwiperSlide key={index}>
                    <EventListSkeleton />{" "}
                  </SwiperSlide>
                );
              })
            : eventsData.length === 0
              ? null
              : eventsData.map((event, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 flex flex-col sm:mb-10 mb-6">
                      <div className="flex items-center mb-2.5">
                        <div className="bg-blue-400 text-white w-15 h-15 flex flex-col justify-center items-center text-lg font-bold mr-4 rounded">
                          <span className="sm:text-sm text-xs text-center  ">
                            {" "}
                            {/* {event.projectDate} */}
                            {format(
                              new Date(event.projectDate.slice(0, 10)),
                              "do",
                            )}
                            <br />
                            {format(
                              new Date(event.projectDate.slice(0, 10)),
                              "MMM",
                            )}
                            <br />
                            {format(
                              new Date(event.projectDate.slice(0, 10)),
                              "yyy",
                            )}
                          </span>
                        </div>
                        <h2 className="text-h2 font-bold text-primary m-0 flex-1">
                          {event.title}
                        </h2>
                        {event.projectDate && (
                          <button className="bg-red-600 text-white rounded py-1 px-2 text-xs ml-2.5">
                            Event Expired
                          </button>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-1.5 ">
                        {event.address}
                      </p>
                      <p
                        className="text-sm text-gray-400 m-0 "
                        dangerouslySetInnerHTML={{
                          __html: event.description,
                        }}
                      />
                    </div>
                  </SwiperSlide>
                ))}
        </Swiper>
      </div>
    </Container>
  );
};

export default EventsPage;
