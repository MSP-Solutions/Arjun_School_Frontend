import React from "react";

const NeedHelp = () => {
  return (
    <div className="bg-[url('https://static.vecteezy.com/system/resources/thumbnails/021/223/734/small_2x/back-to-school-concept-and-degree-achievements-from-education-minimal-background-for-online-education-concept-book-with-graduation-hat-on-color-pastel-background-3d-rendering-illustration-photo.jpg')] bg-cover bg-center min-h-screen">
      <div className=" min-h-screen flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-h2 font-bold text-primary mb-4 max-w-md">
          Need Guidance for Your Child’s Education?
        </h2>
        <p className="text-h4 max-w-md  text-gray-600 mb-6 ">
          Our academic advisors at <strong>Arjun Boarding School</strong> are
          here to help you choose the right program for your child. We provide
          personalized guidance to ensure their learning journey aligns with
          their interests and future goals. Reach out to us today!
        </p>
        <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 font-semibold cursor-pointer">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default NeedHelp;
