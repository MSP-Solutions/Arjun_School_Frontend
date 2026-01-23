import React from "react";
import { FlaskConical, Briefcase, Scale } from "lucide-react";
import { Button } from "../ui/button";
import Container from "../sheared/Container";
import Image from "next/image";

const FacultiesData = [
  {
    image:
      "https://img.freepik.com/free-photo/portrait-male-engineer-working-field-engineers-day-celebration_23-2151615120.jpg?semt=ais_hybrid&w=740&q=80",
    title: "+2 Science",
    description:
      "Our +2 Science program offers a comprehensive curriculum that fosters critical thinking, practical skills, and a deep understanding of scientific principles to prepare students for higher education and careers in science and technology.",
  },
  {
    image:
      "https://img.freepik.com/free-photo/happy-business-people-working-office_53876-25021.jpg?size=626&ext=jpg&ga=GA1.2.2102338123.1697049600",
    title: "+2 Management",
    description:
      "Our +2 Management program is designed to equip students with essential business knowledge, leadership skills, and practical experience, preparing them for successful careers in the dynamic field of management and entrepreneurship.",
  },
  {
    image:
      "https://img.freepik.com/free-photo/lawyers-discussing-legal-documents_1098-18845.jpg?size=626&ext=jpg&ga=GA1.2.2102338123.1697049600",
    title: "+2 Law",
    description:
      "Our +2 Law program provides a solid foundation in legal principles, critical thinking, and ethical considerations, preparing students for further studies in law and careers in the legal profession.",
  },
  {
    image:
      "https://img.freepik.com/free-photo/portrait-male-engineer-working-field-engineers-day-celebration_23-2151615120.jpg?semt=ais_hybrid&w=740&q=80",
    title: "+2 Science",
    description:
      "Our +2 Science program offers a comprehensive curriculum that fosters critical thinking, practical skills, and a deep understanding of scientific principles to prepare students for higher education and careers in science and technology.",
  },
  {
    image:
      "https://img.freepik.com/free-photo/happy-business-people-working-office_53876-25021.jpg?size=626&ext=jpg&ga=GA1.2.2102338123.1697049600",
    title: "+2 Management",
    description:
      "Our +2 Management program is designed to equip students with essential business knowledge, leadership skills, and practical experience, preparing them for successful careers in the dynamic field of management and entrepreneurship.",
  },
  {
    image:
      "https://img.freepik.com/free-photo/lawyers-discussing-legal-documents_1098-18845.jpg?size=626&ext=jpg&ga=GA1.2.2102338123.1697049600",
    title: "+2 Law",
    description:
      "Our +2 Law program provides a solid foundation in legal principles, critical thinking, and ethical considerations, preparing students for further studies in law and careers in the legal profession.",
  },
];

const Faculties = () => {
  return (
    <Container>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <p className="text-3xl font-bold">
          <span className="underline">Facilities</span>
        </p>
        <Button className="bg-primary rounded-sm shadow-none text-white hover:bg-primary/90 px-6 py-2 font-semibold">
          View All
        </Button>
      </div>

      {/* Programs */}
      <div className="grid  md:grid-cols-3 grid-cols-1 pra-gap">
        {FacultiesData.map((item, index) => {
          const image = item.image;
          return (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg shadow-lg p-8 flex flex-col items-center text-center bg-white cursor-pointer"
            >
              {/* Sliding background */}
              <span className="absolute inset-0 bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out z-0"></span>

              {/* Card content */}
              <div className="relative z-10 flex flex-col items-center">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={1000}
                  height={1000}
                  className="rounded object-cover"
                />
                <h3 className="mt-4 text-xl font-semibold text-black group-hover:text-white transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="mt-2 text-gray-600 group-hover:text-white transition-colors duration-500 text-sm">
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

export default Faculties;
