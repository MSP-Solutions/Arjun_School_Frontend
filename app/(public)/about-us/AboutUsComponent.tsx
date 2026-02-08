"use client";

import AboutLoading from "@/components/Loading/user/AboutLoading";
import Container from "@/components/sheared/Container";
import { AboutData } from "@/types/about";
import { axiosInstance } from "@/utils/axiosinstance";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const AboutUsComponent: React.FC = () => {
  const [data, setData] = useState<AboutData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    const fetchData = () =>
      axiosInstance
        .get("/api/about")
        .then(res => {
          setData(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.log(err);
          setLoading(false);
        })
        .finally(() => {
          setLoading(false);
        });
    fetchData();
  }, []);
  return (
    <div>
      <section
        className="relative w-full h-[300px] md:h-[300px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://media.istockphoto.com/id/1164371092/photo/pencil-tray-and-an-apple-on-notebooks-on-school-teachers-desk.jpg?s=612x612&w=0&k=20&c=yXFrDEMvIYqvD8i6YS3ezuUv9_5BeLgas7x1l_27qdo=')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 "></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-2  items-center justify-center h-full text-white text-center px-4 ">
          <h2 className="text-h2 ">About Us</h2>
          <div className="flex  items-center justify-center text-white text-center px-4">
            <Link className="text-p text-white hover:text-secondary" href={"/"}>
              Home{" "}
            </Link>
            <h2 className="text-p text-white "> / About Us</h2>
          </div>
        </div>
      </section>
      <Container className="px-20">
        <div className=" md:space-y-12 space-y-8">
          {loading ? (
            Array.from({ length: 1 }).map((_, index) => {
              return <AboutLoading key={index} />;
            })
          ) : data && data.length > 0 ? (
            [...data]
              .sort((a, b) =>
                a.title === "About Us" ? -1 : b.title === "About Us" ? 1 : 0,
              )
              .map((about, index) => (
                <div key={about.id}>
                  <h2 className="text-h3 underline text-primary pb-4">
                    {about.title}
                  </h2>
                  <div className="grid md:grid-cols-2 grid-cols-1 gap-8 items-start">
                    <Image
                      src={`${
                        about.image ??
                        "https://img.freepik.com/free-photo/about-as-service-contact-information-concept_53876-138509.jpg"
                      }`}
                      alt="About us"
                      height={1000}
                      width={1000}
                      className={`w-full h-80 object-cover ${
                        index % 2 !== 0 ? "md:order-2" : "md:order-1"
                      }`}
                    />
                    <p
                      className={`text-small space-y-1.5 ${
                        index % 2 !== 0 ? "md:order-1" : "md:order-2"
                      }`}
                    >
                      <span
                        dangerouslySetInnerHTML={{
                          __html: about.description,
                        }}
                      />
                      <br />
                    </p>
                  </div>
                </div>
              ))
          ) : (
            <p>No data found</p>
          )}
        </div>
      </Container>
    </div>
  );
};

export default AboutUsComponent;
