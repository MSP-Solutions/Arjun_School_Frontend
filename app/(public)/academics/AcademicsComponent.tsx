// "use client";

// import Container from "@/components/sheared/Container";
// import Image from "next/image";
// import Link from "next/link";
// import React, { useEffect, useState } from "react";

// /* ================= TYPES ================= */
// interface Stream {
//   title: string;
//   description: string;
//   points: string[];
//   image: string;
//   iconBg: string;
// }

// /* ================= DATA ================= */
// const streams: Stream[] = [
//   {
//     title: "Accounting",
//     description:
//       "Explore more details about Management Syllabus for Grade 11 and Grade 12 now!",
//     points: [
//       "Introduction to Accounting",
//       "Journal, Ledger and Trial Balance",
//       "Financial Statements",
//       "Taxation and Auditing Basics",
//       "Preparation for Commerce and Finance Careers",
//     ],
//     image:
//       "https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg",
//     iconBg: "bg-blue-500",
//   },
//   {
//     title: "Economics",
//     description:
//       "Explore more details about Management Syllabus for Grade 11 and Grade 12 now!",
//     points: [
//       "Micro and Macro Economics",
//       "Demand and Supply Analysis",
//       "National Income Accounting",
//       "Economic Development",
//       "Understanding Market Systems",
//     ],
//     image:
//       "https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg",
//     iconBg: "bg-purple-500",
//   },
//   {
//     title: "Computer Science",
//     description:
//       "Explore more details about Management Syllabus for Grade 11 and Grade 12 now!",
//     points: [
//       "Programming Fundamentals",
//       "Database Management Systems",
//       "Web and Software Basics",
//       "Networking and Security",
//       "Logical and Problem-Solving Skills",
//     ],
//     image:
//       "https://i.pinimg.com/736x/08/e5/82/08e5825fe34ad6c945966664b15f9426.jpg",
//     iconBg: "bg-green-500",
//   },
// ];

// /* ================= COMPONENT ================= */
// const AcademicsComponent: React.FC = () => {
//   const [selectedStream, setSelectedStream] = useState<Stream | null>(null);

//   /* Disable background scroll on popup */
//   useEffect(() => {
//     document.body.style.overflow = selectedStream ? "hidden" : "auto";
//   }, [selectedStream]);

//   return (
//     <>
//       {/* ===== Banner Section ===== */}
//       <section
//         className="relative w-full h-[300px] bg-center bg-cover"
//         style={{
//           backgroundImage:
//             "url('https://png.pngtree.com/background/20210709/original/pngtree-school-season-welcome-new-students-blackboard-hand-painted-picture-image_923676.jpg')",
//         }}
//       >
//         <div className="absolute inset-0 " />
//         <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center">
//           <h2 className="text-h2">Academics</h2>
//           <div className="flex gap-1">
//             <Link href="/" className="hover:text-secondary">
//               Home
//             </Link>
//             <span>/ Academics</span>
//           </div>
//         </div>
//       </section>

//       {/* ===== Cards Section ===== */}
//       <Container>
//         <h2 className="text-center text-3xl font-bold mt-10 mb-8">
//           Our Management Streams
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {streams.map((stream, index) => (
//             <div
//               key={index}
//               onClick={() => setSelectedStream(stream)}
//               className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition"
//             >
//               <div className="relative">
//                 <Image
//                   src={stream.image}
//                   alt={stream.title}
//                   width={1000}
//                   height={600}
//                   className="w-full h-48 object-cover"
//                 />
//                 <div
//                   className={`absolute top-4 left-4 w-10 h-10 flex items-center justify-center rounded-full ${stream.iconBg} text-white`}
//                 >
//                   📘
//                 </div>
//               </div>

//               <div className="p-4 text-center">
//                 <h3 className="text-lg font-semibold">{stream.title}</h3>
//                 <p className="text-sm text-gray-500 mt-2">
//                   {stream.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </Container>

//       {/* ===== Popup Modal ===== */}
//       {selectedStream && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
//           <div className="bg-white max-w-xl w-full rounded-lg overflow-hidden relative">
//             {/* Close Button */}
//             <button
//               onClick={() => setSelectedStream(null)}
//               className="absolute top-3 right-3 text-xl text-gray-600 hover:text-secondary cursor-pointer"
//             >
//               ✕
//             </button>

//             <Image
//               src={selectedStream.image}
//               alt={selectedStream.title}
//               width={1000}
//               height={600}
//               className="w-full h-56 object-cover"
//             />

//             <div className="p-6">
//               <h3 className="text-2xl font-bold text-center mb-4">
//                 {selectedStream.title}
//               </h3>

//               <ul className="list-disc list-inside space-y-2 text-gray-700">
//                 {selectedStream.points.map((point, index) => (
//                   <li key={index}>{point}</li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default AcademicsComponent;
