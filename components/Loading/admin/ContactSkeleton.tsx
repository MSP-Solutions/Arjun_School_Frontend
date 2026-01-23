import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const ContactSkeleton = () => {
  return (
    <>
      <div className="bg-white rounded-xl shadow-md p-4 flex flex-col space-y-2">
        <Skeleton className="h-5 w-32" /> {/* Phone */}
        <Skeleton className="h-4 w-24" /> {/* Facebook */}
        <Skeleton className="h-4 w-24" /> {/* TikTok */}
        <Skeleton className="h-4 w-24" /> {/* Instagram */}
        <Skeleton className="h-4 w-24" /> {/* Location */}
        <div className="flex gap-2 mt-4">
          <Skeleton className="h-8 w-16 rounded" />
          <Skeleton className="h-8 w-16 rounded" />
        </div>
      </div>
    </>
  );
};

export default ContactSkeleton;
