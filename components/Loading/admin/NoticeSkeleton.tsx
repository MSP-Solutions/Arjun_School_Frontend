import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
export const NoticeCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Image placeholder */}
      <div className="relative h-48 w-full">
        <Skeleton className="h-full w-full" />
      </div>

      {/* Action buttons placeholder */}
      <div className="p-4 flex gap-2">
        <Skeleton className="h-9 w-16 rounded-md" />
        <Skeleton className="h-9 w-16 rounded-md" />
      </div>
    </div>
  );
};
