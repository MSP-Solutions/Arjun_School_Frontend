"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// Replace with your actual images
const slides = [
  {
    smallText:
      "Enroll In +2 Science At LRI Where Future Scientists And Engineers Take Shape",
    title: "Ignite Curiosity. Build Tomorrow's Innovators.",
    subtitle:
      "Hands-on Labs, Expert Faculty & Pathways to Medicine, Engineering, and Technology.",
    bg: "https://thumbs.dreamstime.com/b/college-student-boy-reading-book-exam-listening-to-music-via-headphones-laptop-youth-tutoring-education-technology-209295259.jpg",
  },
  {
    title: "Build Amazing Websites",
    subtitle:
      "We create responsive, modern, and fast websites using Next.js and React.",
    bg: "https://img.freepik.com/premium-photo/teacher-pupil-study-classroom-with-laptop-online-education_545934-3556.jpg",
  },
  {
    title: "Get Your Projects Done",
    subtitle:
      "We help students complete their assignments and college projects efficiently.",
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

                {slide.smallText && (
                  <motion.p
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative text-sm md:text-lg font-light mb-2"
                  >
                    {slide.smallText}
                  </motion.p>
                )}

                <motion.h1
                  initial={{ y: -50, opacity: 0 }} // start slightly above
                  animate={{ y: 0, opacity: 1 }} // move to original position
                  transition={{
                    duration: 1, // smooth transition
                    delay: 0.5,
                    ease: "easeOut", // natural deceleration
                  }}
                  className="relative text-4xl md:text-6xl font-bold mb-4"
                >
                  {slide.title}
                </motion.h1>

                <motion.p
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.5,
                    ease: "easeOut",
                  }}
                  className="relative text-lg md:text-2xl mb-8 px-4 md:px-0 max-w-2xl"
                >
                  {slide.subtitle}
                </motion.p>

                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="relative flex flex-col md:flex-row gap-4"
                >
                  <Link
                    href="/join"
                    className="bg-orange-500 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-orange-800 hover:scale-105 transition-transform duration-400"
                  >
                    Join the Future Innovators
                  </Link>
                  <Link
                    href="/apply"
                    className="bg-transparent border border-white text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-white hover:text-primary hover:scale-105 transition-transform duration-400"
                  >
                    Apply for +2 Science Today
                  </Link>
                </motion.div>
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
