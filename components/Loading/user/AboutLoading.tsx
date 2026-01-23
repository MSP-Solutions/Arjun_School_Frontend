"use client";

import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const AboutLoading = () => {
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-2 grid-cols-1 gap-8 items-start">
        {/* Image skeleton */}
        <Skeleton className="w-full h-64 rounded" />

        {/* Text skeleton */}
        <div className="space-y-3">
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-5/6 rounded" />
          <Skeleton className="h-4 w-3/4 rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-5/6 rounded" />
          <Skeleton className="h-4 w-3/4 rounded" />
          <Skeleton className="h-4 w-full rounded" />
        </div>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-8 items-start">
        {/* Text skeleton */}
        <div className="space-y-3">
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-5/6 rounded" />
          <Skeleton className="h-4 w-3/4 rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-5/6 rounded" />
          <Skeleton className="h-4 w-3/4 rounded" />
          <Skeleton className="h-4 w-full rounded" />
        </div>
        {/* Image skeleton */}
        <Skeleton className="w-full h-64 rounded" />
      </div>
    </div>
  );
};

export default AboutLoading;
