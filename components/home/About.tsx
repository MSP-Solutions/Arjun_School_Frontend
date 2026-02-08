"use client";
import { useAboutData } from "@/hooks/aboutHooks";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Container from "../sheared/Container";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

const About = () => {
  const route = useRouter();
  const { aboutData, aboutLoading } = useAboutData();
  return (
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-2 pra-gap items-center justify-between ">
        {/* LEFT CONTENT */}
        <div className="">
          {/* <p className="text-small text-secondary mb-3">
            Explore Science, Management, and Law
          </p> */}

          <p className="text-h3  mb-4 text-primary">
            Welcome to Arjun Bording School
          </p>

          {aboutLoading ? (
            <div className="space-y-2">
              <Skeleton className="w-full h-3" />
              <Skeleton className="w-full h-3" />
              <Skeleton className="w-full h-3" />
              <Skeleton className="w-[90%] h-3" />
              <Skeleton className="w-[50%] h-3" />
            </div>
          ) : aboutData && aboutData.length > 0 ? (
            (() => {
              const aboutUsItem = aboutData.find(
                item => item.title === "About Us",
              );
              return aboutUsItem ? (
                <p
                  key={aboutUsItem.id}
                  dangerouslySetInnerHTML={{ __html: aboutUsItem.description }}
                  className=" line-clamp-8"
                />
              ) : (
                <p>No &#34;About Us&#24; found</p>
              );
            })()
          ) : (
            <p>No data found</p>
          )}

          <Button
            onClick={() => route.push("/about-us")}
            className="mt-6 bg-primary text-secondary-foreground hover:bg-primary/90 font-semibold"
          >
            Discover More
          </Button>
        </div>
        {aboutLoading ? (
          <div className="space-y-2">
            <Skeleton className="w-full h-[60vh]" />
          </div>
        ) : aboutData && aboutData.length > 0 ? (
          (() => {
            const aboutUsItem = aboutData.find(
              item => item.title === "About Us",
            );
            return aboutUsItem ? (
              <div className=" flex flex-1 justify-end">
                <div className="relative w-full max-w-[500px] aspect-[4/3]">
                  <Image
                    src={aboutUsItem.image?.toString() ?? "/placeholder.png"}
                    alt="About School"
                    fill
                    className="object-cover rounded"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                </div>
              </div>
            ) : (
              <p>No &#34;About Us&#24; found</p>
            );
          })()
        ) : (
          <p>No data found</p>
        )}
      </div>
    </Container>
  );
};

export default About;
