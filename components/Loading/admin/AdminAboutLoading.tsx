import React from "react";

const AdminAboutLoading = () => {
  return (
    <>
      <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col animate-pulse">
        {/* Image placeholder */}
        <div className="h-48 w-full bg-gray-200" />

        <div className="p-4 flex-1 flex flex-col">
          {/* Title placeholder */}
          <div className="h-6 bg-gray-300 rounded w-3/4 mb-2" />
          {/* Description placeholder */}
          <div className="h-4 bg-gray-300 rounded w-full mb-2" />
          <div className="h-4 bg-gray-300 rounded w-full mb-4" />

          {/* Buttons placeholder */}
          <div className="flex gap-2 mt-auto">
            <div className="h-8 w-20 bg-gray-300 rounded" />
            <div className="h-8 w-20 bg-gray-300 rounded" />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminAboutLoading;
