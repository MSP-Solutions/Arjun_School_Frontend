export const  EventSkeletonCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden relative animate-pulse">
      {/* Read More Button Skeleton */}
      <div className="absolute top-2 right-2 h-7 w-20 bg-gray-300 rounded z-10"></div>

      {/* Image Skeleton */}
      <div className="w-full h-48 bg-gray-300"></div>

      {/* Date & Title */}
      <div className="flex items-start p-4">
        {/* Date Box Skeleton */}
        <div className="bg-gray-300 text-white font-bold text-xl p-2 rounded mr-4 text-center w-16 h-24 flex flex-col justify-between">
          <div className="h-6 bg-gray-400 rounded"></div>
          <div className="h-4 bg-gray-400 rounded"></div>
          <div className="h-4 bg-gray-400 rounded"></div>
        </div>

        {/* Title & Address Skeleton */}
        <div className="flex-1">
          <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-full"></div>
        </div>
      </div>
    </div>
  );
};


export const EventListSkeleton = () => {
  return (
    <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 flex flex-col sm:mb-10 mb-6 animate-pulse">
      {/* Top Row */}
      <div className="flex items-center mb-2.5">
        {/* Date Box Skeleton */}
        <div className="bg-gray-300 w-15 h-15 flex flex-col justify-center items-center mr-4 rounded">
          <div className="h-3 w-8 bg-gray-400 rounded mb-1"></div>
          <div className="h-3 w-10 bg-gray-400 rounded mb-1"></div>
          <div className="h-3 w-9 bg-gray-400 rounded"></div>
        </div>

        {/* Title Skeleton */}
        <div className="h-6 bg-gray-300 rounded w-1/2"></div>

        {/* Expired Button Skeleton */}
        <div className="h-6 w-20 bg-gray-300 rounded ml-2.5"></div>
      </div>

      {/* Address Skeleton */}
      <div className="h-4 bg-gray-300 rounded w-2/3 mb-1.5"></div>

      {/* Description Skeleton */}
      <div className="space-y-1">
        <div className="h-3 bg-gray-300 rounded w-full"></div>
        <div className="h-3 bg-gray-300 rounded w-5/6"></div>
        <div className="h-3 bg-gray-300 rounded w-4/6"></div>
      </div>
    </div>
  );
};
