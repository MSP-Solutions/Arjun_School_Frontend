import About from "@/components/home/About";
import AcademicPrograms from "@/components/home/AcademicPrograms";
import EventsPage from "@/components/home/Events";
import Faculties from "@/components/home/Faculties";
import HomeBanner from "@/components/home/HomeBanner";
import LatestNews from "@/components/home/LatestNews";
import NeedHelp from "@/components/home/NeedHelp";
import OurProjects from "@/components/home/OurProjects";
import SubjectNav from "@/components/home/SubjectNav";
import TestimonialSection from "@/components/home/Testimonial";
import MessageSection from "@/components/home/Message";
import PartnerSection from "@/components/home/Partner";
import PopUpBanner from "@/components/home/PopUpBanner";

export default function Home() {
  return (
    <>
      <PopUpBanner />
      <HomeBanner />
      <SubjectNav />
      <About />
      <MessageSection />
      <AcademicPrograms />
      <NeedHelp />
      <Faculties />
      <EventsPage />
      <LatestNews />
      <OurProjects />
      <NeedHelp />
      <TestimonialSection />
      <PartnerSection />
    </>
  );
}
