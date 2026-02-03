"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Container from "../sheared/Container";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { AboutData } from "@/types/about";
import { axiosInstance } from "@/utils/axiosinstance";
import { Skeleton } from "../ui/skeleton";

const About = () => {
  const route = useRouter();
  const [data, setData] = useState<AboutData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    const fetchData = () =>
      axiosInstance
        .get("/api/about")
        .then(res => {
          setData(res.data);
          setLoading(false);
        })
        .catch(err => {
          console.log(err);
          setLoading(false);
        })
        .finally(() => {
          setLoading(false);
        });
    fetchData();
  }, []);
  return (
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-2 pra-gap items-center justify-between ">
        {/* LEFT CONTENT */}
        <div>
          {/* <p className="text-small text-secondary mb-3">
            Explore Science, Management, and Law
          </p> */}

          <p className="text-h3  mb-4 text-primary">
            Welcome to Arjun Bording School
          </p>

          {loading ? (
            <div className="space-y-2">
              <Skeleton className="w-full h-3" />
              <Skeleton className="w-full h-3" />
              <Skeleton className="w-full h-3" />
              <Skeleton className="w-[90%] h-3" />
              <Skeleton className="w-[50%] h-3" />
            </div>
          ) : data && data.length > 0 ? (
            (() => {
              const aboutUsItem = data.find(item => item.title === "About Us");
              return aboutUsItem ? (
                <p
                  key={aboutUsItem.id}
                  dangerouslySetInnerHTML={{ __html: aboutUsItem.description }}
                  className=" line-clamp-5"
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
        <div className=" flex flex-1 justify-end">
          <Image
            src="https://oxfordlearning.com/wp-content/uploads/2025/03/AdobeStock_132869690-scaled.jpeg"
            alt="About School"
            width={500}
            height={200}
            className="object-cover rounded"
          />
        </div>
      </div>
    </Container>
  );
};

export default About;
