import { AboutData } from "@/types/about";
import { publicAboutData } from "@/lib/publicData";

export const useAboutData = () => {
  const aboutData: AboutData[] = publicAboutData;
  return { aboutData, aboutLoading: false };
};
