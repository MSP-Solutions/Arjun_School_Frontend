import React from "react";
import type { Metadata } from "next";
import ContactPage from "./ContactComponent";

export const metadata: Metadata = {
  title: "Contact Us | Arjun Boarding School",
  description: "Get in touch with our school for any inquiries or information.",
};

const Page = () => {
  return (
    <div>
      <ContactPage />{" "}
    </div>
  );
};

export default Page;
