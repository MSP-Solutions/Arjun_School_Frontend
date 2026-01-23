"use client";

import { TeacherData } from "@/types/teacher";
import { axiosInstance } from "@/utils/axiosinstance";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaInstagram, FaTwitter, FaFacebookF } from "react-icons/fa";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Shiv Raj Pant",
    role: "Chairman",
    image:
      "https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    name: "Yashodhara Pant",
    role: "Founder-Trustee",
    image:
      "https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    name: "Yashrekha Pant",
    role: "Founder-Trustee",
    image:
      "https://img.freepik.com/free-photo/portrait-smiling-charming-young-man-grey-t-shirt-standing-against-plain-background_23-2148213406.jpg?semt=ais_hybrid&w=740&q=80",
  },
];


const OurTeamComponent: React.FC = () => {
  const [ourTeam, setOurTeam] = useState<TeacherData[]>([]);
  const [director, setDirector] = useState<TeacherData[]>([]);
  const [chairman, setChairman] = useState<TeacherData[]>([])
  const [trustee, setTrustee] = useState<TeacherData[]>([])
  useEffect(() => {
    const fetchOurTeam = () => {
      axiosInstance
        .get("/teacher/")
        .then(res => {
          const data = res.data.data;
          setOurTeam(res.data.data);
          setDirector(
            data.filter(
              (item: TeacherData) => item.teacher_role == "DIRECTOR",
            ),
          );
          setChairman(
            data.filter(
              (item: TeacherData) => item.teacher_role == "CHAIRMAN",
            ),
          );
          setTrustee(
            data.filter(
              (item: TeacherData) => item.teacher_role == "FOUNDER-TRUSTEE",
            ),
          );
        })
        .catch(err => {
          console.log(err);
        });
    };
    fetchOurTeam();
  }, []);
  console.log("this is the director",director, ourTeam)
  return (
    <>
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Heading */}
          <h2 className="text-center text-primary text-h2 font-semibold tracking-widest mb-8">
            BOARD OF TRUSTEES
          </h2>

          {/* Cards */}
          <div className=" flex items-center justify-center ">
            <div className="flex flex-wrap gap-10 w-full max-w-5xl justify-center">

              {chairman.map((member, index) => (
                <div
                  key={index}
                  className="bg-white shadow-md overflow-hidden relative w-[300px]"
                >
                  {/* Image */}
                  <div className="relative  h-[200px]">
                    <Image
                      src={member.image ?? "/PlaceholderPerson.png"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Slanted orange strip */}
                  <div className="absolute bottom-28.5 left-0 w-full h-3 bg-orange-500 transform -skew-y-2" />

                  {/* Content */}
                  <div className="p-6 flex justify-between items-start">
                    <div>
                      <h3 className="text-p text-black font-semibold">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {member.teacher_role}
                      </p>
                    </div>

                    {/* Social icons */}
                    <div className="flex flex-col gap-3 text-gray-400">
                      <FaInstagram className="hover:text-orange-500 cursor-pointer" />
                      <FaTwitter className="hover:text-orange-500 cursor-pointer" />
                      <FaFacebookF className="hover:text-orange-500 cursor-pointer" />
                    </div>
                  </div>
                </div>
              ))}
              {trustee.map((member, index) => (
                <div
                  key={index}
                  className="bg-white shadow-md overflow-hidden relative w-[300px]"
                >
                  {/* Image */}
                  <div className="relative  h-[200px]">
                    <Image
                      src={member.image ?? "/PlaceholderPerson.png"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Slanted orange strip */}
                  <div className="absolute bottom-28.5 left-0 w-full h-3 bg-orange-500 transform -skew-y-2" />

                  {/* Content */}
                  <div className="p-6 flex justify-between items-start">
                    <div>
                      <h3 className="text-p text-black font-semibold">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {member.teacher_role}
                      </p>
                    </div>

                    {/* Social icons */}
                    <div className="flex flex-col gap-3 text-gray-400">
                      <FaInstagram className="hover:text-orange-500 cursor-pointer" />
                      <FaTwitter className="hover:text-orange-500 cursor-pointer" />
                      <FaFacebookF className="hover:text-orange-500 cursor-pointer" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 ">
        <div className="max-w-7xl mx-auto px-4">
          {/* Heading */}
          <h2 className="text-center text-h2 text-primary font-semibold tracking-widest mb-8">
            Director
          </h2>

          {/* Cards */}
          <div className=" flex items-center justify-center ">
            <div className="flex flex-wrap gap-10 w-full max-w-5xl justify-center">
              {director.map((member, index) => (
                <div
                  key={index}
                  className="bg-white shadow-md overflow-hidden relative w-[300px]"
                >
                  {/* Image */}
                  <div className="relative  h-[200px]">
                    <Image
                      src={member.image ?? "/PlaceholderPerson.png"}
                      alt={member.name ?? "name"}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Slanted orange strip */}
                  <div className="absolute bottom-28.5 left-0 w-full h-3 bg-orange-500 transform -skew-y-2" />

                  {/* Content */}
                  <div className="p-6 flex justify-between items-start">
                    <div>
                      <h3 className="text-p text-black font-semibold">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {member.teacher_role}
                      </p>
                    </div>

                    {/* Social icons */}
                    <div className="flex flex-col gap-3 text-gray-400">
                      <FaInstagram className="hover:text-orange-500 cursor-pointer" />
                      <FaTwitter className="hover:text-orange-500 cursor-pointer" />
                      <FaFacebookF className="hover:text-orange-500 cursor-pointer" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 ">
        <div className="max-w-7xl mx-auto px-4">
          {/* Heading */}
          <h2 className="text-center text-h2 text-primary font-semibold tracking-widest mb-8">
            CORE TEACHERS
          </h2>

          {/* Cards */}
          <div className=" flex items-center justify-center ">
            <div className="flex flex-wrap gap-10 w-full max-w-5xl justify-center">
              {ourTeam.map((member, index) => (
                <div
                  key={index}
                  className="bg-white shadow-md overflow-hidden relative w-[200px]"
                >
                  {/* Image */}
                  <div className="relative  h-[200px]">
                    <Image
                      src={member.image ?? "/PlaceholderPerson.png"}
                      alt={member.name ?? "image"}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Slanted orange strip */}
                  <div className="absolute bottom-[60px] left-0 w-full h-4 bg-orange-500 transform -skew-y-2" />

                  {/* Content */}
                  <div className="text-center -space-y-1 p-3">
                    <div className="-space-y-1">
                      <h3 className="text-p text-black font-semibold">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-500 ">
                        <i>( {member.subject} )</i>
                      </p>
                    </div>

                    {/* Social icons */}
                    {/* <div className="flex justify-center gap-3 text-gray-400 pt-2">
                      <FaInstagram className="hover:text-orange-500 cursor-pointer" />
                      <FaTwitter className="hover:text-orange-500 cursor-pointer" />
                      <FaFacebookF className="hover:text-orange-500 cursor-pointer" />
                    </div> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default OurTeamComponent;
