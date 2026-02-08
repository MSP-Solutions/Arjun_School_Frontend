import { useEffect, useState } from "react";
import { axiosInstance } from "@/utils/axiosinstance";
import { AboutData } from "@/types/about";

export const useAboutData = () => {
  const [aboutData, setAboutData] = useState<AboutData[]>([]);
  const [aboutLoading, setAboutLoading] = useState<boolean>(true);

  useEffect(() => {
    axiosInstance
      .get("/api/about")
      .then(res => {
        setAboutData(res.data);
      })
      .catch(err => {
        console.error(err);
      })
      .finally(() => {
        setAboutLoading(false);
      });
  }, []);

  return { aboutData, aboutLoading };
};
