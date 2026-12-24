import { AboutData } from "@/types/about";
import { BlogData } from "@/types/blogs";
import { EventData } from "@/types/events";
import { Info } from "@/types/others";
import { TeacherData } from "@/types/teacher";

export const publicContactInfo: Info = {
  phoneNumber: "+977-9857027925",
  location: "Resunga Municipality-01, Tamghas, Gulmi, Nepal",
};

export const publicLocationMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2745.8794939342642!2d83.2414937754804!3d28.067436775977644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399641dc4078ce07%3A0xa90a26abdb60b9df!2sArjun%20Boarding%20High%20School!5e1!3m2!1sen!2snp!4v1798100085283!5m2!1sen!2snp";

export const publicAboutData: AboutData[] = [
  {
    id: 1,
    title: "About Us",
    description:
      "Arjun Boarding Higher Secondary School is a premier educational institution in Tamghas, Gulmi, Nepal. Established in 1984, we offer quality NEB-affiliated Science and Management programs designed to nurture academic excellence, critical thinking, and strong moral values. Supported by experienced faculty, modern learning facilities, and a vibrant range of extracurricular and sports activities, we prepare students to excel in higher studies and build successful careers in an ever-changing world.",
    image: "/schoolBuilding.png",
  },
];

export const publicTeam: TeacherData[] = [
  {
    id: 1,
    name: "Mr. Dan Bahadur K.C.",
    subject: "",
    teacher_role: "Principal & Founder",
    teachingClasses: "",
    image: "/team/danBahadur.png",
  },
  {
    id: 2,
    name: "Mr. Dilli Raj Bhusal",
    subject: "",
    teacher_role: "Board of Director",
    teachingClasses: "",
    image: "/team/dilliRaj.png",
  },
  {
    id: 3,
    name: "Vivek Panthi",
    subject: "",
    teacher_role: "Vice Principal",
    teachingClasses: "",
    image: "/team/vivekPanthi.jpeg",
  },
  {
    id: 4,
    name: "Mr. Surya Bahadur K.C.",
    subject: "",
    teacher_role: "Board of Director",
    teachingClasses: "",
    image: "/team/suryaB.jpeg",
  },
];

export const publicBlogs: BlogData[] = [
  {
    id: 1,
    title: "Arjun Boarding School: Learning in Tamghas",
    publishDate: "December 24, 2026",
    author: "Arjun Boarding School",
    description: [
      "Located in Tamghas, Gulmi, Arjun Boarding Higher Secondary School has served its community since 1984. It offers NEB-affiliated Science and Management programs, providing students with two academic fields to explore as they plan their further studies.",
      "Science and Management each introduce different questions and ways of thinking. Students can learn about both options and consider their interests, strengths, and future goals when choosing a direction for their studies.",
      "Families looking for information about the school can explore the pages on this site or contact the school in Tamghas. The gallery also offers a visual overview of the school and its learning spaces.",
    ].join("\n\n"),
    image: "/schoolBuilding.png",
  },
  {
    id: 2,
    title: "Exploring Science and Management",
    publishDate: "December 24, 2026",
    author: "Arjun Boarding School",
    description: [
      "Arjun Boarding School offers NEB-affiliated Science and Management programs. Each field covers different subjects and skills, and students can explore the options that connect with their curiosity and longer-term goals.",
      "Science study encourages asking questions, looking carefully at evidence, and working through explanations. These habits are useful across subjects and can help learners approach unfamiliar problems with patience and clear reasoning.",
      "Management introduces ideas about organizations, planning, and decision-making. Before selecting a program, students can review course requirements and discuss their interests and next steps with their family and school.",
    ].join("\n\n"),
    image: "/facilities/scienceLab.png",
  },
  {
    id: 3,
    title: "Learning Spaces Around Our School",
    publishDate: "December 24, 2026",
    author: "Arjun Boarding School",
    description: [
      "The school gallery includes photos of a library, computer lab, and science lab. Together, these spaces represent different parts of a learning environment: reading, using technology, and exploring scientific topics.",
      "A library gives learners a place to spend time with books and other reading materials. Computer and science labs introduce practical settings where technology and scientific ideas can be explored alongside classroom study.",
      "Browse the gallery to see the available school photos. For details about facilities, courses, or visiting the campus, contact the school directly.",
    ].join("\n\n"),
    image: "/facilities/library.png",
  },
];
export const publicEvents: EventData[] = [];

export const publicGalleryImages = [
  { id: 1, title: "School Life 1", url: "/galley/image.png" },
  { id: 2, title: "School Life 2", url: "/galley/image0.jpg" },
  { id: 3, title: "School Life 3", url: "/galley/image1.jpg" },
  { id: 4, title: "School Life 4", url: "/galley/image3.jpg" },
  { id: 5, title: "School Life 5", url: "/galley/image4.jpg" },
  { id: 6, title: "School Life 6", url: "/galley/image56.jpg" },
  { id: 7, title: "School Life 7", url: "/galley/image7.jpg" },
  { id: 8, title: "School Life 8", url: "/galley/image78.jpg" },
];

export const publicBannerImages = [
  "/galley/image0.jpg",
  "/galley/image1.jpg",
  "/galley/image3.jpg",
  "/galley/image4.jpg",
  "/galley/image56.jpg",
];
