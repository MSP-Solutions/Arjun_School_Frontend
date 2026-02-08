"use client";
import Image from "next/image";
import Container from "../sheared/Container";
import useNews from "@/hooks/news";
import { Skeleton } from "../ui/skeleton";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

const LatestNews = () => {
  const { loading, latestOne, latestThreeAfterOne } = useNews();
  const router = useRouter();
  return (
    <Container>
      <div className="text-center mb-8 flex items-center justify-between">
        <h2 className="text-h2 font-bold text-primary border-b-2 border-primary sm:pb-2 pb-1">
          Latest News
        </h2>
        <Button
          onClick={() => router.push("/news")}
          className="sm:px-8 sm:py-4 hover:bg-primary/90 "
        >
          View All News
        </Button>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1">
        {/* Hero Section */}

        <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
          {loading ? (
            <Skeleton className="h-full w-full rounded-lg" />
          ) : (
            latestOne.map(item => (
              <div
                key={item.id}
                className="w-full h-64 md:h-96 rounded-lg shadow-lg 
             bg-cover bg-center 
             flex flex-col justify-end 
             p-4 text-white"
                style={{
                  backgroundImage: `linear-gradient(
      to top,
      rgba(0,0,0,0.6),
      rgba(0,0,0,0.2)
    ), url(${item.image || "/placeholder.png"})`,
                }}
              >
                <p className="text-h3 font-semibold">{item.title}</p>
                <p
                  className="text-sm line-clamp-2  "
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
