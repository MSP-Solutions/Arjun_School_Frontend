import type { Metadata } from "next";
import OurTeamComponent from "../../../components/aboutUs/OurTeamComponent";
import AboutUsComponent from "./AboutUsComponent";

export const metadata: Metadata = {
  title: "About Us | Arjun Boarding School",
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
