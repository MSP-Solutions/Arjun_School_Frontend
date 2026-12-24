import About from "@/components/home/About";
import Faculties from "@/components/home/Faculties";
import HomeBanner from "@/components/home/HomeBanner";
import LatestNews from "@/components/home/LatestNews";
import MessageSection from "@/components/home/Message";
import NeedHelp from "@/components/home/NeedHelp";
import PartnerSection from "@/components/home/Partner";
import TestimonialSection from "@/components/home/Testimonial";

export default function Home() {
  return (
    <>
      <HomeBanner />
      {/* <SubjectNav /> */}
      <About />
      <MessageSection />
      {/* <AcademicPrograms /> */}
      <NeedHelp />
      <Faculties />
      {/* <EventsPage /> */}
      <LatestNews />
      {/* <OurProjects /> */}
      <NeedHelp />
      <TestimonialSection />
      <PartnerSection />
    </>
  );
}
