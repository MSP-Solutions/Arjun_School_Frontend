// components/Footer.tsx
"use client";
import React from "react";
import Image from "next/image";
import Container from "./Container";
import { useContactInfo } from "@/hooks/useContactInfo";
import Link from "next/link";
import { useAboutData } from "@/hooks/aboutHooks";
import { Skeleton } from "../ui/skeleton";

const Footer = () => {
  const { data, loading } = useContactInfo();
  const { aboutData, aboutLoading } = useAboutData();
  return (
    <div className="bg-primary">
      <footer className=" text-white  relative">
        <Container className=" mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* School Info Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                {/* Placeholder for logo image; replace with actual logo URL */}
                <Image
                  src="/logo.png"
                  alt=" School Logo"
                  width={50}
                  height={50}
                  className="rounded-full bg-white p-0.5"
                />
                <div>
                  <h2 className="text-2xl font-bold">Arjun Boarding School</h2>
                </div>
              </div>
              {/* <p className="text-sm ">Excellence in Education Since 1983 A.D.</p> */}
              {aboutLoading ? (
                <div className="space-y-2">
                  <Skeleton className="w-full h-3" />
                  <Skeleton className="w-full h-3" />
                  <Skeleton className="w-full h-3" />
                  <Skeleton className="w-[90%] h-3" />
                  <Skeleton className="w-[50%] h-3" />
                </div>
              ) : aboutData && aboutData.length > 0 ? (
                (() => {
                  const aboutUsItem = aboutData.find(
                    item => item.title === "About Us",
                  );
                  return aboutUsItem ? (
                    <p
                      key={aboutUsItem.id}
                      dangerouslySetInnerHTML={{
                        __html: aboutUsItem.description,
                      }}
                      className=" line-clamp-5 -pt-8"
                    />
                  ) : (
                    <p>No &#34;About Us&#24; found</p>
                  );
                })()
              ) : (
                <p>No data found</p>
              )}
            </div>

            {/* Quick Links Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <nav className="flex flex-col space-y-3 ">
                <Link
                  href="/"
                  className={` text-sm    rounded-sm hover:underline  font-semibold `}
                  // onClick={() => setOpen(false)}
                >
                  Home
                </Link>

                <Link
                  href="/about-us"
                  className={` text-sm    rounded-sm hover:underline  font-semibold `}
                  // onClick={() => setOpen(false)}
                >
                  About Us
                </Link>

                <Link
                  href="/alumni"
                  className={` text-sm   rounded-sm hover:underline  font-semibold `}
                >
                  Alumni
                </Link>

                <Link
                  href="/facilities"
                  className={` text-sm    rounded-sm hover:underline  font-semibold `}
                >
                  Facilities
                </Link>

                <Link
                  href="/blogs"
                  className={` text-sm  rounded-sm hover:underline  font-semibold `}
                >
                  Blogs
                </Link>

                <Link
                  href="/collaboration"
                  className={` text-sm  rounded-sm hover:underline  font-semibold `}
                >
                  Collaboration
                </Link>
              </nav>
            </div>

            {/* location  and contact information */}
            <div className="mb-8 space-y-2">
              <h3 className="text-lg font-semibold mb-4">
                Contact Information
              </h3>
              <p className="text-sm">
                Resunga Municipality-01, Tamghas, Gulmi, Nepal
              </p>
              <div className="space-y-1 text-sm">
                <div>
                  {loading ? <Skeleton className="w-full h-3" /> : data?.email}
                </div>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  School:{" "}
                  {loading ? (
                    <Skeleton className="w-[60%] h-3" />
                  ) : (
                    data?.phoneNumber
                  )}
                </div>
              </div>
            </div>

            {/* Information Officer Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold mb-4">
                Vice Principal 
              </h3>
              <div className="flex flex-col items-start md:items-start">
                {/* Placeholder for officer image; replace with actual image URL */}
                <Image
                  src="/team/vivekPanthi.jpeg" // Replace with actual photo path
                  alt="Vivek Panthi"
                  width={100}
                  height={150}
                  className="rounded mb-2"
                />
                <p className="text-sm">
                  Mr. Vivek Panthi
                </p>
                <p className="text-sm">
                 Vice Principal
                </p>
                <p className="text-sm">
                  +977-9867195140
                </p>
                {/* <p className="text-sm">panthivivek@gmail.com</p>
                <p className="text-sm">+977-980000000</p> */}
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Bar */}
        <div className="bg-secondary sm:py-6 py-3 mt-8 relative">
          <div className="container mx-auto px-4 text-center text-white text-sm">
            © 2025 All Right Reserved By Arjun Boarding School
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
