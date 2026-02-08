import Container from "@/components/sheared/Container";
import GalleryComponent from "./GalleryComponent";
import Link from "next/link";
import { Metadata } from "next";
export const metadata : Metadata = {
  title: "Gallery | Arjun Boarding School",
  description: "Explore the photo gallery of Arjun Boarding School, showcasing our vibrant School life, events, and student activities.",
};

const page = () => {
  return (
    <div>
      <section
        className="relative w-full h-[300px] md:h-[300px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://t3.ftcdn.net/jpg/05/21/80/20/360_F_521802004_nCsw5H8eghoSUXCVwSV8TVUT0aICK2Lt.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 "></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-2  items-center justify-center h-full text-white text-center px-4 ">
          <h2 className="text-h2 ">Gallery </h2>
          <div className="flex  items-center justify-center text-white text-center px-4">
            <Link className="text-p text-white hover:text-secondary" href={"/"}>
              Home{" "}
            </Link>
            <h2 className="text-p text-white "> / Gallery</h2>
          </div>
        </div>
      </section>
      <Container>
        <GalleryComponent />
      </Container>
    </div>
  );
};

export default page;
