import { BlogData } from "@/types/blogs";
import { publicBlogs } from "@/lib/publicData";

const useNews = () => {
  const news: BlogData[] = publicBlogs;

  /* ---------- DERIVED DATA ---------- */
  const latestOne = news.slice(0, 1);
  const latestThreeAfterOne = news.slice(1, 4);

  return {
    loading: false,
    latestOne,
    latestThreeAfterOne,
  };
};

export default useNews;
