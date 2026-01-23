import React from "react";
import CollaborationComp from "./CollaborationComp";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Collaboration",
  description: "Collaboration page of our website",
};

const page = () => {
  return (
    <div>
      <CollaborationComp />
    </div>
  );
};

export default page;
