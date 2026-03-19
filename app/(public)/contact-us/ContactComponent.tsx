"use client";
import Container from "@/components/sheared/Container";
import { Button } from "@/components/ui/button";
import { Info } from "@/types/others";
import { axiosInstance } from "@/utils/axiosinstance";
import { Loader, Search } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ContactComponent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loadingSubmit , setLoadingSubmit] = useState<boolean>(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [data, setData] = useState<Info>();
  useEffect(() => {
    const fetchData = () => {
      axiosInstance
        .get("/api/contact")
        .then(res => {
          setData(res.data[0]);
          console.log(res.data[0]);
        })
        .catch(err => {
          console.log(err);
        });
    };
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingSubmit(true)

    try {
      const res = await axiosInstance.post("/api/send-email", formData);

      if (res.status === 200) {
        toast.dismiss();
        toast.success("Message sent successfully ");

        //  Reset form
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      }
      setLoadingSubmit(false)
    } catch (error) {
      console.error(error);
      toast.dismiss();
      toast.error("Failed to send message ");
      setLoadingSubmit(false)
    }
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
      content: ["Resunga Municipality-01, Tamghas, Gulmi, Nepal"],
    },
  ];

  return (
    <div>
      <section
        className="relative w-full h-[300px] md:h-[300px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://ctl.net/cdn/shop/files/Contact_Us_Banner_2160x.png?v=1753742545')",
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
        <div className="flex flex-wrap justify-center gap-4 p-4 sm:pb-10 pb-4 bg-white">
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

        <div className="grid grid-cols-1  sm:grid-cols-2 sm:gap-10 gap-6 ">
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
              disabled={loadingSubmit}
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
              disabled={loadingSubmit}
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
              disabled={loadingSubmit}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-32 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                required
              ></textarea>
            </div>

            <Button
            disabled={loadingSubmit}
              type="submit"
              className="  text-white font-medium py-2 rounded-md transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
            >
              {loadingSubmit ? <span className="flex items-center justify-between gap-2"> <Loader className="animate-spin" /> Sending...</span> : "Send Message"}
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
