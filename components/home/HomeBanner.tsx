"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// Replace with your actual images
const slides = [
  {
   
    bg: "https://thumbs.dreamstime.com/b/college-student-boy-reading-book-exam-listening-to-music-via-headphones-laptop-youth-tutoring-education-technology-209295259.jpg",
  },
  {
   
    bg: "https://img.freepik.com/premium-photo/teacher-pupil-study-classroom-with-laptop-online-education_545934-3556.jpg",
  },
  {
   
    bg: "https://img.freepik.com/premium-photo/banner-teacher-pupil-school-boy-with-laptop-home-online-education-laptop-homeschooling_545934-17798.jpg?w=360",
  },
];

const slideVariants = {
  enter: (direction : any) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction : any) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

const HeroCarousel = () => {
  const [[currentSlide, direction], setCurrentSlide] = useState([0, 0]);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(([prev]) => [(prev + 1) % slides.length, 1]);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const paginate = (newDirection: any) => {
    setCurrentSlide(([prev]) => {
      let next = prev + newDirection;
      if (next < 0) next = slides.length - 1;
      if (next >= slides.length) next = 0;
      return [next, newDirection];
    });
  };

  return (
    <section className="relative w-full h-screen overflow-hidden z-0">
      <AnimatePresence initial={false} custom={direction}>
        {slides.map(
          (slide, index) =>
            index === currentSlide && (
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "tween", duration: 1 }}
                className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center text-white"
                style={{
                  backgroundImage: `url(${slide.bg})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black/40"></div>

              

                

               
              </motion.div>
            )
        )}
      </AnimatePresence>

      {/* Carousel Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() =>
              setCurrentSlide(([prev]) => [index, index > prev ? 1 : -1])
            }
            className={`w-4 h-4 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>

      {/* Optional manual controls */}
      <button
        onClick={() => paginate(-1)}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-white text-3xl z-20"
      >
        &#10094;
      </button>
      <button
        onClick={() => paginate(1)}
        className="absolute right-5 top-1/2 -translate-y-1/2 text-white text-3xl z-20"
      >
        &#10095;
      </button>
    </section>
  );
};

export default HeroCarousel;
