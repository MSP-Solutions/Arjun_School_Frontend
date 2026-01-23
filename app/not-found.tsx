"use client"
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter()
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <h1 className="text-7xl font-bold text-gray-800">404</h1>

      <p className="mt-4 text-xl font-semibold text-gray-700">Page Not Found</p>

      <p className="mt-2 max-w-md text-gray-500">
        Sorry, the page you are looking for doesn’t exist or has been moved.
      </p>

      <Button
        onClick={()=> router.back()}
        className="mt-6 rounded-lg bg-primary px-6 py-3 text-white transition hover:bg-primary/80"
      >
        Go Back 
      </Button>
    </div>
  );
}
