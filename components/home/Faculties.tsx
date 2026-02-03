import Image from "next/image";
import Container from "../sheared/Container";
import { Button } from "../ui/button";

const FacultiesData = [
  {
    image:
      "/facilities/library.png",
    title: "Library",
    description:
      "A well-stocked library with books, journals, and digital resources to support students’ learning and research.",
  },
  {
    image:
      "/facilities/computerLab.png",
    title: "Computer Lab",
    description:
      "State-of-the-art computer lab with modern PCs, internet access, and software to enhance digital literacy and coding skills.",
  },
  {
    image:
      "/facilities/scienceLab.png",
    title: "Science Lab",
    description:
      "Fully-equipped physics, chemistry, and biology labs for hands-on experiments and practical learning.",
  },
  {
    image:
      "/facilities/playGround.png",
    title: "Playground",
    description:
      "Spacious playground for sports, games, and physical education activities, encouraging fitness and teamwork.",
  },
  {
    image:
      "/facilities/music&art.png",
    title: "Music & Arts Room",
    description:
      "Dedicated room for music, art, and creative activities to nurture students’ talents and creativity.",
  },
  {
    image:
      "/facilities/cafeteria.png",
    title: "Cafeteria",
    description:
      "Clean and hygienic cafeteria providing healthy meals and snacks for students and staff.",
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
