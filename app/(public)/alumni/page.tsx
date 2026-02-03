import Container from "@/components/sheared/Container";
import AlumniComponent from "./AlumniComponent";
import OurAlumniComponent from "./AlumniStudents";

export const metadata = {
  title: "Alumni | Our School",
  description: " our alumni and explore their achievements and stories.",
};

const page = () => {
  return (
    <>
      <AlumniComponent />
      <OurAlumniComponent />
    </>
  );
};

export default page;
