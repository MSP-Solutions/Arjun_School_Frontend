"use client";
import Image from "next/image";
import Container from "../sheared/Container";
import useNews from "@/hooks/news";
import { Skeleton } from "../ui/skeleton";

const LatestNews = () => {
  const { loading, latestOne, latestThreeAfterOne } = useNews();
  return (
    <Container>
      <div className="grid md:grid-cols-2 grid-cols-1">
        {/* Hero Section */}

        <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
          {loading ? (
            <Skeleton className="h-full w-full rounded-lg" />
          ) : (
            latestOne.map(item => (
              <div key={item.id} className="absolute inset-0">
                {/* Dynamic Background Image */}
                <Image
                  src={item.image ? item.image : "/placeholder.png"}
                  alt={item.title ?? "image"}
                  fill
                  className="object-cover"
                  priority
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40" />

                {/* Text */}
                <h2 className="absolute bottom-12 left-4 text-secondary text-3xl font-bold">
                  Latest News
                </h2>

                <p
                  className="absolute bottom-4 left-4 text-h3 text-primary"
                  dangerouslySetInnerHTML={{ __html: item.description }}
                />
              </div>
            ))
          )}
        </div>

        {/* News Cards */}
        <div className="max-w-6xl mx-auto px-4 space-y-4  ">
          {latestThreeAfterOne.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 sm:px-6 px-3 sm:py-4 py-2"
            >
              <div className="flex  sm:gap-4 gap-2 ">
                <Image
                  src={item.image ? item.image : "/placeholder.png"}
                  alt={item.title}
                  width={100}
                  height={100}
                  className="w-20 h-20 object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-primary">
                    {item.title}
                  </h3>
                  <p
                    className="text-gray-700 line-clamp-2 "
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  />

                  <p className="text-sm text-gray-500 ">{item.publishDate}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default LatestNews;
