// "use client";

// import { EventSkeletonCard } from "@/components/Loading/user/EventsLoadingPage";
// import Container from "@/components/sheared/Container";
// import useEvents from "@/hooks/events";
// import { format } from "date-fns";
// import { MapPin } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import { Navigation, Pagination } from "swiper/modules";
// import { Swiper, SwiperSlide } from "swiper/react";

// const EventsProjects: React.FC = () => {
//   const { eventsData, selectedEvent, setSelectedEvent, loading } = useEvents();

//   return (
//     <>
//       {/* Header Banner */}
//       <section
//         className="relative w-full h-[300px] md:h-[300px] bg-center bg-cover"
//         style={{
//           backgroundImage:
//             "url('https://png.pngtree.com/background/20210709/original/pngtree-school-season-welcome-new-students-blackboard-hand-painted-picture-image_923676.jpg')",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/40"></div>
//         <div className="relative z-10 flex flex-col gap-2 items-center justify-center h-full text-white text-center px-4">
//           <h2 className="text-4xl font-bold">Events & Projects</h2>
//           <div className="flex items-center justify-center gap-2 text-white">
//             <Link href={"/"} className="hover:text-secondary">
//               Home
//             </Link>
//             <span>/ Events & Projects</span>
//           </div>
//         </div>
//       </section>

//       <Container>
//         <h2 className="text-h2 text-primary underline">Events & Projects</h2>
//         {/* Events Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
//           {loading ? (
//             Array.from({ length: 6 }).map((_, index) => {
//               return <EventSkeletonCard key={index} />;
//             })
//           ) : eventsData.length === 0 ? (
//             <p className="text-gray-400">No Events available</p>
//           ) : (
//             eventsData.map((event, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-lg shadow-md overflow-hidden relative hover:shadow-xl transition cursor-pointer"
//               >
//                 {/* Read More Button */}
//                 <button
//                   className="absolute top-2 right-2 bg-primary hover:bg-primary/90 text-white px-3 py-1 rounded  text-sm z-10"
//                   onClick={() => setSelectedEvent(event)}
//                 >
//                   Read More
//                 </button>
//                 <div className="relative w-full h-48">
//                   <Image
//                     src={event.files[0] ?? "/placeholder.png"} // show first image only
//                     alt={event.title}
//                     fill
//                     style={{ objectFit: "cover" }}
//                   />
//                 </div>
//                 {/* Date & Title */}
//                 <div className="flex items-start p-4">
//                   <div className="bg-primary text-white font-bold text-xl p-2 rounded mr-4 text-center">
//                     {/* {event.projectDate} */}
//                     {format(new Date(event.projectDate.slice(0, 10)), "do")}

//                     <br />
//                     {format(new Date(event.projectDate.slice(0, 10)), "MMMM")}
//                     <br />
//                     {format(new Date(event.projectDate.slice(0, 10)), "yyy")}
//                   </div>
//                   <div>
//                     <h2 className="text-xl font-semibold text-primary">
//                       {event.title}
//                     </h2>
//                     <p className="text-sm text-gray-600 flex items-start">
//                       <span className="mr-1 text-primary mt-1">
//                         <MapPin size={15} />
//                       </span>{" "}
//                       {event.address}
//                     </p>
//                     <span
//                       className="text-gray-600 line-clamp-2  wrap-break-word"
//                       dangerouslySetInnerHTML={{ __html: event.description }}
//                     />
//                   </div>
//                 </div>

//                 {/* Static Image */}
//               </div>
//             ))
//           )}
//         </div>
//       </Container>
//       {/* Modal Popup */}

//       {selectedEvent && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center">
//           {/* Overlay */}
//           <div
//             className="absolute inset-0 bg-black/60"
//             onClick={() => setSelectedEvent(null)} // click outside modal closes it
//           ></div>

//           {/* Modal Content */}
//           <div className="relative bg-white rounded-lg max-w-3xl w-full overflow-hidden z-50 animate-fadeIn">
//             {/* Close Button */}
//             <button
//               onClick={() => setSelectedEvent(null)}
//               className="absolute top-3 right-3 text-gray-500 hover:text-secondary text-2xl font-bold z-50 cursor-pointer"
//             >
//               ✕
//             </button>

//             {/* Swiper for Modal */}
//             <div className="relative w-full h-64 md:h-96">
//               <Swiper
//                 modules={[Navigation, Pagination]}
//                 navigation
//                 pagination={{ clickable: true }}
//                 className="h-full"
//               >
//                 {selectedEvent.files.map((img, idx) => (
//                   <SwiperSlide key={idx}>
//                     <Image
//                       src={img}
//                       alt={selectedEvent.title}
//                       fill
//                       style={{ objectFit: "cover" }}
//                     />
//                   </SwiperSlide>
//                 ))}
//               </Swiper>
//             </div>

//             {/* Event Details */}
//             <div className="p-6">
//               <div className="flex items-center mb-4">
//                 <div className="bg-primary text-white font-bold text-xl p-2 rounded mr-4 text-center">
//                   {/* {event.projectDate} */}
//                   {format(
//                     new Date(selectedEvent.projectDate.slice(0, 10)),
//                     "do",
//                   )}

//                   <br />
//                   {format(
//                     new Date(selectedEvent.projectDate.slice(0, 10)),
//                     "MMMM",
//                   )}
//                   <br />
//                   {format(
//                     new Date(selectedEvent.projectDate.slice(0, 10)),
//                     "yyy",
//                   )}
//                 </div>
//                 <div>
//                   <h2 className="text-2xl font-semibold text-gray-800">
//                     {selectedEvent.title}
//                   </h2>
//                   <p className="text-gray-600 flex items-start">
//                     <span className="mr-1 text-primary mt-1">
//                       <MapPin size={15} />
//                     </span>{" "}
//                     {selectedEvent.address}
//                   </p>
//                 </div>
//               </div>
//               <p
//                 className="text-gray-700 "
//                 dangerouslySetInnerHTML={{
//                   __html: selectedEvent.description,
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default EventsProjects;
