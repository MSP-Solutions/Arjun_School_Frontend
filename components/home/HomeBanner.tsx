"use client";

import { BannerImage } from "@/types/notice";
import { axiosInstance } from "@/utils/axiosinstance";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";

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
  const [bannerImage, setBannerImage] = useState<BannerImage[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch banners
  useEffect(() => {
    axiosInstance
      .get("/api/banner")
      .then(res => setBannerImage(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Auto slide AFTER images load
  useEffect(() => {
    if (!bannerImage.length) return;

    const interval = setInterval(() => {
      setCurrentSlide(([prev]) => [(prev + 1) % bannerImage.length, 1]);
    }, 5000);

    return () => clearInterval(interval);
  }, [bannerImage.length]);

  const paginate = (newDirection: number) => {
    setCurrentSlide(([prev]) => {
      let next = prev + newDirection;
      if (next < 0) next = bannerImage.length - 1;
      if (next >= bannerImage.length) next = 0;
      return [next, newDirection];
    });
  };

  if (loading) return null;

  return (
    <section className="relative w-full h-[380px] overflow-hidden">
      <AnimatePresence initial={false} custom={direction}>
        {loading
          ? Array.from({ length: 2 }).map((_, index) => {
              return (
                <Skeleton className="h-full w-full bg-gray-300" key={index} />
              );
            })
          : bannerImage.map(
              (slide, index) =>
                index === currentSlide && (
                  <motion.div
                    key={slide.id || index}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                  >
                    {/* Image with preserved ratio */}
                    <Image
                      src={slide.image.toString()}
                      alt="Banner"
                      fill
                      priority
                      sizes="100vw"
                      className="object-cover "
                    />

                    {/* Dark overlay */}
                    {/* <div className="absolute inset-0 bg-black/40" /> */}
                  </motion.div>
                ),
            )}
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {bannerImage.map((_, index) => (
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
