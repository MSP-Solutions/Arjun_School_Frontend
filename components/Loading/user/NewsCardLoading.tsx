"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const NewsCardLoading = () => {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden">
      {/* Image Skeleton */}
      <div className="relative w-full h-64">
        <Skeleton className="w-full h-full" />
      </div>

      {/* Content Skeleton */}
      <div className="p-6 flex flex-col justify-between">
        <div className="space-y-3 mb-4">
          {/* Title */}
          <Skeleton className="h-6 w-3/4" />

          {/* Description (2 lines like line-clamp-2) */}
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>

        {/* Read More */}
        <Skeleton className="h-4 w-24 mt-auto" />
      </div>
    </div>
  );
};

export default NewsCardLoading;
