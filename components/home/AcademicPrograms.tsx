"use client"
import React from "react";
import { Button } from "../ui/button";
import Container from "../sheared/Container";
import { FlaskConical, Briefcase, Scale } from "lucide-react";
import { useRouter } from "next/navigation";

const AcademicData = [
  {
    icon: FlaskConical,
    title: "+2 Science",
    description:
      "Our +2 Science program offers a comprehensive curriculum that fosters critical thinking, practical skills, and a deep understanding of scientific principles to prepare students for higher education and careers in science and technology.",
  },
  {
    icon: Briefcase,
    title: "+2 Management",
    description:
      "Our +2 Management program is designed to equip students with essential business knowledge, leadership skills, and practical experience, preparing them for successful careers in the dynamic field of management and entrepreneurship.",
  },
  {
    icon: Scale,
    title: "+2 Law",
    description:
      "Our +2 Law program provides a solid foundation in legal principles, critical thinking, and ethical considerations, preparing students for further studies in law and careers in the legal profession.",
  },
  {
    icon: FlaskConical,
    title: "+2 Science",
    description:
      "Our +2 Science program offers a comprehensive curriculum that fosters critical thinking, practical skills, and a deep understanding of scientific principles to prepare students for higher education and careers in science and technology.",
  },
  {
    icon: Briefcase,
    title: "+2 Management",
    description:
      "Our +2 Management program is designed to equip students with essential business knowledge, leadership skills, and practical experience, preparing them for successful careers in the dynamic field of management and entrepreneurship.",
  },
  {
    icon: Scale,
    title: "+2 Law",
    description:
      "Our +2 Law program provides a solid foundation in legal principles, critical thinking, and ethical considerations, preparing students for further studies in law and careers in the legal profession.",
  },
];

const AcademicPrograms = () => {
  const router = useRouter()
  return (
    <Container>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <p className="text-h2 text-primary">
          <span className="underline">Academic</span> Programs
        </p>
        <Button
          variant="outline"
          className="bg-primary rounded-sm shadow-none text-white hover:bg-primary/90 hover:text-white px-8 py-2 font-semibold"
          onClick={()=> router.push("/academics")}
        >
          View All
        </Button>
      </div>

      {/* Programs */}
      <div className="grid pra-gap md:grid-cols-3">
        {AcademicData.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="group relative overflow-hidden bg-white rounded-lg shadow p-8 flex flex-col items-center text-center "
            >
              {/* Sliding background */}
              <span className="absolute inset-0 bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0"></span>

              {/* Card content */}
              <div className="relative z-10 flex flex-col items-center sm:gap-4 gap-2">
                <Icon className="w-10 h-12 md:size-14 size-8 text-primary group-hover:text-white transition-colors duration-500" />
                <h3 className="text-h3 font-semibold text-black group-hover:text-white transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-small group-hover:text-white transition-colors duration-500">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Container>
  );
};

export default AcademicPrograms;
