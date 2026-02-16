import { Metadata } from "next";
import React from "react";
import NewsComponent from "./newsComponent";
export const metadata: Metadata = {
  title: "News | Arjun Boarding School",
  description:
    "Stay updated with the latest news and events at Arjun Boarding School, including academic achievements, extracurricular activities, and important announcements.",
};
const page = () => {
  return (
    <div>
      <NewsComponent />{" "}
    </div>
  );
};

export default page;
