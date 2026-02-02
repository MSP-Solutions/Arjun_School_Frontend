"use client";
import Container from "@/components/sheared/Container";
import { Button } from "@/components/ui/button";
import { Info } from "@/types/others";
import { axiosInstance } from "@/utils/axiosinstance";
import { Search } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";



const ContactComponent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [data, setData] = useState<Info >();
    useEffect(() => {
      const fetchData = () => {
        axiosInstance
          .get("/api/contact")
          .then(res => {
            setData(res.data[0]);
            console.log(res.data[0])
          })
          .catch(err => {
            console.log(err);
          });
      };
      fetchData();
    }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // You can add API call here to send the message
  };

  const contacts = [
  {
    icon: (
      <Search 
        className="w-6 h-6 text-purple-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        ></path>
      </Search>
    ),
    title: "Email Address",
    content: [`${data?.email}`],
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-orange-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        ></path>
      </svg>
    ),
    title: "Phone",
    content: [`${data?.phoneNumber}`],
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-blue-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        ></path>
      </svg>
    ),
    title: "Open Hours",
    content: ["Sun - Fri", "8AM - 6PM"],
  },
  {
    icon: (
      <svg
        className="w-6 h-6 text-green-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        ></path>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
        ></path>
      </svg>
    ),
    title: "Location",
    content: ["Kalanki,", "Kathmandu, Nepal"],
  },
];

  return (
    <div>
      <section
        className="relative w-full h-[300px] md:h-[300px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://t4.ftcdn.net/jpg/04/28/83/13/360_F_428831304_hJvIAY5N71vNZE2TOEFA19IWOlgwqJFO.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 "></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-2  items-center justify-center h-full text-white text-center px-4 ">
          <h2 className="text-h2 ">Contact Us</h2>
          <div className="flex  items-center justify-center text-white text-center px-4">
            <Link className="text-p text-white hover:text-secondary" href={"/"}>
              Home{" "}
            </Link>
            <h2 className="text-p text-white pl-1.5"> / Contact Us</h2>
          </div>
        </div>
      </section>
      <Container className=" w-full  shadow-md rounded-md">
        <div className="flex justify-center space-x-4 p-4 sm:pb-10 pb-4 bg-white">
          {contacts.map((contact, index) => (
            <div
              key={index}
              className="bg-blue-100 rounded-lg p-4 w-48 text-center"
            >
              <div className="flex justify-center mb-2">{contact.icon}</div>
              <h3 className="text-sm font-semibold">{contact.title}</h3>
              {contact.content.map((line, lineIndex) => (
                <p key={lineIndex} className="text-xs">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:gap-10 gap-6 ">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 border rounded-lg p-6 shadow-sm bg-white"
          >
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Get In Touch
              </h2>
              <p className="text-gray-500 mt-1">We’d love to hear from you!</p>
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-32 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                required
              ></textarea>
            </div>

            <Button
              type="submit"
              className="  text-white font-medium py-2 rounded-md transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
            >
              Send Message
            </Button>
          </form>

          <iframe
            src={`${data?.location}`}
            width="600"
            height="450"
            loading="lazy"
            className="h-full w-full rounded object-cover"
          />
        </div>
      </Container>
    </div>
  );
};

export default ContactComponent;
