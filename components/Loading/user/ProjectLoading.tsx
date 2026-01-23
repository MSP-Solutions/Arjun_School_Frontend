import { Skeleton } from "@/components/ui/skeleton";

export function ProjectCardSkeleton() {
  return (
    <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden ">
      {/* Image skeleton */}
      <Skeleton className="absolute inset-0 h-full w-full rounded-lg" />

      {/* Title skeleton */}
      <div className="absolute bottom-10 left-0 w-full p-2">
        <Skeleton className="h-5 w-1/3  rounded-md" />
      </div>

      {/* Description skeleton */}
      <div className="absolute bottom-0  left-0 w-full p-2 space-y-2">
        <Skeleton className="h-4 bg-gray-300 w-3/4 rounded-md" />
        <Skeleton className="h-4 w-1/2 bg-gray-300 rounded-md" />
      </div>
    </div>
  );
}
