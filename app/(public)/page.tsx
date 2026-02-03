import About from "@/components/home/About";
import AlumniSection from "@/components/home/AlumniSection";
import Faculties from "@/components/home/Faculties";
import HomeBanner from "@/components/home/HomeBanner";
import LatestNews from "@/components/home/LatestNews";
import MessageSection from "@/components/home/Message";
import NeedHelp from "@/components/home/NeedHelp";
import PartnerSection from "@/components/home/Partner";
import PopUpBanner from "@/components/home/PopUpBanner";
import TestimonialSection from "@/components/home/Testimonial";

export default function Home() {
  return (
    <>
      <PopUpBanner />
      <HomeBanner />
      {/* <SubjectNav /> */}
      <About />
      <MessageSection />
      {/* <AcademicPrograms /> */}
      <NeedHelp />
      <Faculties />
      {/* <EventsPage /> */}
      <LatestNews />
      <AlumniSection />
      {/* <OurProjects /> */}
      <NeedHelp />
      <TestimonialSection />
      <PartnerSection />
    </>
  );
}
