import Container from "@/components/sheared/Container";
import Link from "next/link";
import React from "react";

const collaborationData = [
  {
    title: "Academic Collaboration",
    description:
      "Partnering with educational institutions to enhance academic excellence, research opportunities, and student exchange programs.",
  },
  {
    title: "Industry Partnership",
    description:
      "Working with industry leaders to bridge the gap between education and real-world experience through training and internships.",
  },
  {
    title: "Community Engagement",
    description:
      "Collaborating with communities to promote social responsibility, innovation, and sustainable development.",
  },
];

const CollaborationComp = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full h-[300px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://www.shutterstock.com/image-vector/abstract-illustration-two-hands-holding-600nw-2525903879.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col gap-2 items-center justify-center h-full text-white text-center px-4">
          <h2 className="text-h2">Collaboration</h2>
          <div className="flex items-center">
            <Link
              href="/"
              className="text-p text-white hover:text-secondary transition"
            >
              Home
            </Link>
            <span className="px-2">/</span>
            <span className="text-p text-white">Collaboration</span>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <Container className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-primary">
              Collaboration
            </h1>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              We believe in strong partnerships that create opportunities for
              learning, innovation, and growth.
            </p>
          </div>

          {/* Cards (MAP) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {collaborationData.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md p-6 border-t-4 border-orange-500 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-14">
            <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-medium hover:bg-orange-600 transition">
              Partner With Us
            </button>
          </div>
        </div>
      </Container>
    </>
  );
};

export default CollaborationComp;
