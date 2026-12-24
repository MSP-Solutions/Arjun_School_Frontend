import Container from "@/components/sheared/Container";
import { publicAboutData } from "@/lib/publicData";
import Image from "next/image";
import Link from "next/link";

const AboutUsComponent = () => (
  <div>
    <section
      className="relative w-full h-[300px] bg-center bg-cover"
      style={{
        backgroundImage:
          "url('https://media.istockphoto.com/id/1164371092/photo/pencil-tray-and-an-apple-on-notebooks-on-school-teachers-desk.jpg?s=612x612&w=0&k=20&c=yXFrDEMvIYqvD8i6YS3ezuUv9_5BeLgas7x1l_27qdo=')",
      }}
    >
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 flex flex-col gap-2 items-center justify-center h-full text-white text-center px-4">
        <h2 className="text-h2">About Us</h2>
        <div className="flex items-center justify-center">
          <Link className="text-p text-white hover:text-secondary" href="/">
            Home
          </Link>
          <span className="text-p pl-1.5">/ About Us</span>
        </div>
      </div>
    </section>

    <Container className="px-4 md:px-20">
      {publicAboutData.map(about => (
        <section key={about.id} className="py-10">
          <h2 className="text-h3 underline text-primary pb-4">{about.title}</h2>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-8 items-center">
            <Image
              src={typeof about.image === "string" ? about.image : "/schoolBuilding.png"}
              alt="Arjun Boarding School building"
              height={1000}
              width={1000}
              className="w-full h-80 object-cover"
            />
            <p className="text-small">{about.description}</p>
          </div>
        </section>
      ))}
    </Container>
  </div>
);

export default AboutUsComponent;
