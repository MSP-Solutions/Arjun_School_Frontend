import { BlogData } from "@/types/blogs";
import { axiosInstance } from "@/utils/axiosinstance";
import { useEffect, useState } from "react";

const useNews = () => {
  const [news, setNews] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchNews = async () => {
    try {
      setLoading(true);

      const res = await axiosInstance.get("/api/blog");
      const blogs: BlogData[] = res?.data?.blogs || [];

      setNews(blogs);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  /* ---------- DERIVED DATA ---------- */
  const latestOne = news.slice(0, 1);
  const latestThreeAfterOne = news.slice(1, 4);

  return {
    loading,
    latestOne,
    latestThreeAfterOne,
  };
};

export default useNews;
