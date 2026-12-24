"use client";

import Container from "@/components/sheared/Container";
import { Button } from "@/components/ui/button";
import {
  publicContactInfo,
  publicLocationMapEmbedUrl,
} from "@/lib/publicData";
import { Clock3, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

const contacts = [
  {
    icon: <Phone className="w-6 h-6 text-orange-500" />,
    title: "Principal",
    content: [publicContactInfo.phoneNumber ?? ""],
  },
  {
    icon: <Clock3 className="w-6 h-6 text-blue-500" />,
    title: "Open Hours",
    content: ["Sun - Fri", "8AM - 6PM"],
  },
  {
    icon: <MapPin className="w-6 h-6 text-green-500" />,
    title: "Location",
    content: [publicContactInfo.location ?? ""],
  },
];

const ContactComponent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      "",
      formData.message,
    ].join("\n");

    window.location.href = `mailto:?subject=${encodeURIComponent(
      "Contact Us - Arjun Boarding School",
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div>
      <section
        className="relative w-full h-[300px] md:h-[300px] bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://ctl.net/cdn/shop/files/Contact_Us_Banner_2160x.png?v=1753742545')",
        }}
      >
        <div className="absolute inset-0" />
        <div className="relative z-10 flex flex-col gap-2 items-center justify-center h-full text-white text-center px-4">
          <h2 className="text-h2">Contact Us</h2>
          <div className="flex items-center justify-center text-white text-center px-4">
            <Link className="text-p text-white hover:text-secondary" href="/">
              Home
            </Link>
            <span className="text-p pl-1.5">/ Contact Us</span>
          </div>
        </div>
      </section>

      <Container className="w-full shadow-md rounded-md">
        <div className="flex flex-wrap justify-center gap-4 p-4 sm:pb-10 pb-4 bg-white">
          {contacts.map(contact => (
            <div
              key={contact.title}
              className="bg-blue-100 rounded-lg p-4 w-48 text-center"
            >
              <div className="flex justify-center mb-2">{contact.icon}</div>
              <h3 className="text-sm font-semibold">{contact.title}</h3>
              {contact.content.map((line, index) => (
                <p key={index} className="text-xs">
                  {line}
                </p>
              ))}
              {contact.title === "Principal" && contact.content[0] && (
                <a
                  href={`tel:${contact.content[0]}`}
                  className="mt-2 inline-block text-xs underline"
                >
                  Call
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-10 gap-6">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 border rounded-lg p-6 shadow-sm bg-white"
          >
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Get In Touch
              </h2>
              <p className="text-gray-500 mt-1">We’d love to hear from you!</p>
              <p className="text-xs text-gray-500 mt-2">
                Submitting opens your email app. Add the school&apos;s email
                address there to send your message.
              </p>
            </div>

            <div>
              <label htmlFor="contact-name" className="block mb-2 font-medium text-gray-700">
                Name
              </label>
              <input
                id="contact-name"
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
              <label htmlFor="contact-email" className="block mb-2 font-medium text-gray-700">
                Email
              </label>
              <input
                id="contact-email"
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
              <label htmlFor="contact-message" className="block mb-2 font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-32 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                required
              />
            </div>

            <Button
              type="submit"
              className="text-white font-medium py-2 rounded-md transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
            >
              Prepare Email
            </Button>
          </form>

          <div className="min-h-72 sm:min-h-0 w-full overflow-hidden rounded">
            <iframe
              title="Arjun Boarding High School location on Google Maps"
              src={publicLocationMapEmbedUrl}
              width="600"
              height="450"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full min-h-72 w-full border-0"
            />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ContactComponent;
