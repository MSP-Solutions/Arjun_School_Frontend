import Container from "@/components/sheared/Container";
import Image from "next/image";
import React from "react";

const VisionMission = () => {
  return (
    <Container>
      <h2 className="text-h3 underline text-primary pb-4">
        Our Vision and Mission
      </h2>
      <div className="grid sm:grid-cols-2 grid-cols-1 sm:gap-8 gap-4">
        <div>
          <p className="text-small">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores
            amet error tenetur optio, autem eaque dolorum ea earum? Nam odio cum
            odit reprehenderit. Impedit laboriosam cumque voluptatibus quas
            inventore deleniti dolor dolorum labore, dolorem harum delectus
            iusto autem minus recusandae dicta veniam, porro tempore quaerat
            expedita eveniet quo. Minus quos nam, tempore rerum labore soluta ab
            dolore omnis dicta provident tempora exercitationem nemo nobis autem
            ad non repellat architecto sapiente officia pariatur, ducimus,
            debitis vel. Delectus, eum nihil. Quibusdam dicta odio
            reprehenderit? Dignissimos, quo quibusdam quisquam fugiat eaque, id
            repudiandae recusandae doloremque aliquam quod rerum at laudantium
            quis repellat atque? debitis vel. Delectus, eum nihil. Quibusdam
            dicta odio reprehenderit? Dignissimos, quo quibusdam quisquam fugiat
            eaque, id repudiandae recusandae doloremque aliquam quod rerum at
            laudantium quis repellat atque? debitis vel. Delectus, eum nihil.
            Quibusdam dicta odio reprehenderit? Dignissimos, quo quibusdam
            quisquam fugiat eaque, id repudiandae recusandae doloremque aliquam
            quod rerum at
          </p>
        </div>
        <Image
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFrTkvXdW6zpy1J1djyuWWYQxfhY4s5nYiyA&s"
          }
          alt="School Image"
          width={1000}
          height={1000}
          className="rounded h-64 object-cover"
        />
      </div>
      <ol type="1" className="list-decimal list-inside text-small pt-4 sm:space-y-2.5 space-y-2">
        <li>
          Providing ‘world-class education’ to become a globalized citizen.
        </li>
        <li>
          Offering a stimulating environment for the inherent talent in students
          to get explored for their holistic development.
        </li>
        <li>
          Developing competent human resource capable of meeting the challenges
          of identity at national and international levels.
        </li>
        <li>
          Transforming each pupil into noble citizens imbibing universal human
          culture, values, and beliefs for healthy social life.
        </li>
        <li>
          Empowering every student rise beyond the average level of performance
          and ‘strive for excellence’.
        </li>
        <li>
          The school has ever been on robust move with a team of committed
          professionals pursuing these goals through quality education.
        </li>
      </ol>
    </Container>
  );
};

export default VisionMission;
