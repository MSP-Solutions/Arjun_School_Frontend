import Image from "next/image";

const AlumniStudents = () => (
  <section className="py-12">
    <div className="max-w-5xl mx-auto px-4 text-center">
      <h2 className="text-3xl font-bold mb-8 text-primary">Our Alumni</h2>
      <Image
        src="/alumniImage.png"
        alt="Arjun Boarding School alumni"
        width={1000}
        height={600}
        className="w-full max-h-[480px] object-cover rounded-xl"
      />
      <p className="mt-6 text-gray-600">
        Alumni profiles will be added to the school&apos;s static content when
        verified details are available.
      </p>
    </div>
  </section>
);

export default AlumniStudents;
