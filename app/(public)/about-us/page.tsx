import React from "react";
import type { Metadata } from "next";
import AboutUsComponent from "./AboutUsComponent";
import VisionMission from "../../../components/aboutUs/VisionMission";
import OurTeamComponent from "../../../components/aboutUs/OurTeamComponent";

export const metadata: Metadata = {
  title: "About Us | Our School",
  description:
    "Learn more about our school, our values, and our commitment to quality education.",
};

const Page = () => {
  return (
    <>
      <AboutUsComponent />
      {/* <VisionMission /> */}
      <OurTeamComponent />
    </>
  );
};

export default Page;
