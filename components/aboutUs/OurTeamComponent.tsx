import { publicTeam } from "@/lib/publicData";
import Image from "next/image";

const OurTeamComponent = () => (
  <section className="py-12 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4">
      <h2 className="text-center text-primary text-h2 font-semibold tracking-widest mb-8">
        SCHOOL LEADERSHIP
      </h2>
      <div className="flex flex-wrap gap-8 justify-center">
        {publicTeam.map(member => (
          <article
            key={member.id}
            className="bg-white shadow-md overflow-hidden relative w-[260px]"
          >
            <div className="relative h-[220px]">
              <Image
                src={member.image || "/PlaceholderPerson.png"}
                alt={member.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="h-3 bg-orange-500 -skew-y-2" />
            <div className="p-5">
              <h3 className="font-semibold text-black">{member.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{member.teacher_role}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default OurTeamComponent;
