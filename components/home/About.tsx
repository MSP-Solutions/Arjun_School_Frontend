"use client";
import React from "react";
import Image from "next/image";
import Container from "../sheared/Container";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

const About = () => {
  const route = useRouter();
  return (
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-2 pra-gap items-center justify-between py-18 ">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-small text-secondary mb-3">
            Explore Science, Management, and Law
          </p>

          <p className="text-h3  mb-4 text-primary">Welcome to School.Name</p>

          <p className="text-p">
            Since 1988 A.D., LRI School has nurtured students to lead and excel
            globally. Offering +2 Science, Management & Law programs, we foster
            innovation, critical thinking, and practical skills to help learners
            thrive as future scientists, leaders, and legal professionals.
          </p>
          <Button
            onClick={() => route.push("/about-us")}
            className="mt-6 bg-primary text-secondary-foreground hover:bg-primary/90 font-semibold"
          >
            Discover More
          </Button>
        </div>
        <div className=" flex flex-1 justify-end">
          <Image
            src="https://oxfordlearning.com/wp-content/uploads/2025/03/AdobeStock_132869690-scaled.jpeg"
            alt="About School"
            width={500}
            height={200}
            className="object-cover rounded"
          />
        </div>
      </div>
    </Container>
  );
};

export default About;
