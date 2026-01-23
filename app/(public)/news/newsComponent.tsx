"use client";

import NewsCardLoading from "@/components/Loading/user/NewsCardLoading";
import Container from "@/components/sheared/Container";
import { BlogData } from "@/types/blogs";
import { axiosInstance } from "@/utils/axiosinstance";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

const PAGE_SIZE = 6;

const NewsComponent = () => {
  const [news, setNews] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState("");

  const observerRef = useRef<HTMLDivElement | null>(null);

  /* ---------------- FETCH DATA ---------------- */
  const fetchNews = async (pageNo: number, reset = false) => {
    try {
      pageNo === 0 ? setLoading(true) : setLoadingMore(true);

      const res = await axiosInstance.get(
        `/blog/?keyword=${search}&page=${pageNo}&size=${PAGE_SIZE}`,
      );

      const blogs = res.data.blogs || [];

      setHasMore(blogs.length === PAGE_SIZE);

      setNews(prev => (reset ? blogs : [...prev, ...blogs]));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  /* ---------------- INITIAL + SEARCH ---------------- */
  useEffect(() => {
    setPage(0);
    fetchNews(0, true);
  }, [search]);

  /* ---------------- INFINITE SCROLL ---------------- */
  useEffect(() => {
    if (!observerRef.current || !hasMore) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && !loadingMore) {
          setPage(prev => prev + 1);
        }
      },
      { threshold: 1 },
    );

    observer.observe(observerRef.current);

    return () => observer.disconnect();
  }, [hasMore, loadingMore]);

  /* ---------------- FETCH NEXT PAGE ---------------- */
  useEffect(() => {
    if (page === 0) return;
    fetchNews(page);
  }, [page]);

  return (
    <div className="bg-gray-50">
      {/* Hero */}
      <section
        className="relative w-full h-[300px] bg-center bg-cover flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFrTkvXdW6zpy1J1djyuWWYQxfhY4s5nYiyA&s')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h2 className="text-4xl font-bold mb-2">News</h2>
          <div className="flex justify-center gap-2">
            <Link href="/">Home</Link>
            <span>/ News</span>
          </div>
        </div>
      </section>

      {/* Search */}
      <Container className="py-8 flex flex-wrap justify-between">
        <h1 className="text-h2 text-primary">Latest News</h1>

        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            placeholder="Search news by author or title"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="
      w-full
      px-4
      py-2
      pr-10
      border
      border-gray-300
      rounded-lg
      focus:outline-none
      focus:ring-2
      focus:ring-primary
      focus:border-primary
    "
          />

          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
        </div>
      </Container>

      {/* News Grid */}
      <Container className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <NewsCardLoading key={i} />)
          : news.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition"
              >
                <div className="relative w-full h-64">
                  <Image
                    src={item.image ?? "/placeholder.png"}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-4 flex flex-col">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p
                    className="text-gray-600 line-clamp-2"
                    dangerouslySetInnerHTML={{
                      __html: item.description,
                    }}
                  />
                  <Link
                    href={`/news/${item.id}`}
                    className="mt-4 text-secondary font-medium hover:underline"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            ))}
      </Container>

      {/* Loading more */}
      {loadingMore && (
        <Container className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 py-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <NewsCardLoading key={i} />
          ))}
        </Container>
      )}

      {/* Observer Target */}
      <div ref={observerRef} className="h-10" />
    </div>
  );
};

export default NewsComponent;
