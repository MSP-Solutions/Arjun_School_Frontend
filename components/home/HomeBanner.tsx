"use client";

import { AnimatePresence, motion } from "framer-motion";
import { publicBannerImages } from "@/lib/publicData";
import Image from "next/image";
import { useEffect, useState } from "react";

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

const HeroCarousel = () => {
  const [[currentSlide, direction], setCurrentSlide] = useState<
    [number, number]
  >([0, 0]);
  useEffect(() => {
    if (publicBannerImages.length < 2) return;

    const interval = setInterval(() => {
      setCurrentSlide(([prev]) => [(prev + 1) % publicBannerImages.length, 1]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const paginate = (newDirection: number) => {
    setCurrentSlide(([prev]) => {
      let next = prev + newDirection;
      if (next < 0) next = publicBannerImages.length - 1;
      if (next >= publicBannerImages.length) next = 0;
      return [next, newDirection];
    });
  };



  return (
    <section className="relative w-full h-[380px] overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        {publicBannerImages.map(
          (image, index) =>
            index === currentSlide && (
              <motion.div
                key={image}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 1 }}
                className="absolute inset-0"
              >
                <Image
                  src={image}
                  alt={`Arjun Boarding School gallery photo ${index + 1}`}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </motion.div>
            ),
        )}
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {publicBannerImages.map((_, index) => (
          <button
            key={index}
            onClick={() =>
              setCurrentSlide(([prev]) => [index, index > prev ? 1 : -1])
            }
            className={`w-3 h-3 rounded-full transition ${
              index === currentSlide ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Controls */}
      <button
        disabled={publicBannerImages.length < 2}
        onClick={() => paginate(-1)}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-white text-3xl z-20"
      >
        &#10094;
      </button>
      <button
        disabled={publicBannerImages.length < 2}
        onClick={() => paginate(1)}
        className="absolute right-5 top-1/2 -translate-y-1/2 text-white text-3xl z-20"
      >
        &#10095;
      </button>
    </section>
  );
};

export default HeroCarousel;
