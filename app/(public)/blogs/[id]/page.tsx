"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { axiosInstance } from "@/utils/axiosinstance";
import { BlogData } from "@/types/blogs";

const NewsDetailsPage = () => {
  const { id } = useParams();
  const [news, setNews] = useState<BlogData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchNewsDetails = async () => {
      try {
        const res = await axiosInstance.get(`/api/blog/${id}`);
        setNews(res.data);
      } catch (error) {
        console.log(error);
        setNews(null);
      } finally {
        setLoading(false);
      }
    };

    fetchNewsDetails();
  }, [id]);

  /* ---------------- Loading Skeleton ---------------- */
  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-10 animate-pulse">
        <div className="w-full h-[400px] bg-gray-200 rounded-xl mb-6" />

        <div className="h-8 bg-gray-200 rounded w-3/4 mb-4" />
        <div className="h-4 bg-gray-200 rounded w-full mb-2" />
        <div className="h-4 bg-gray-200 rounded w-11/12 mb-2" />
        <div className="h-4 bg-gray-200 rounded w-10/12" />
      </div>
    );
  }

  /* ---------------- Empty State ---------------- */
  if (!news) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-xl font-semibold text-gray-700">News not found</p>
        <p className="text-gray-500 mt-2">
          The article you’re looking for doesn’t exist.
        </p>
      </div>
    );
  }

  /* ---------------- Content ---------------- */
  return (
    <div className="max-w-4xl mx-auto px-4 py-14">
      <div className="relative w-full h-[420px] rounded-2xl overflow-hidden mb-8 shadow-lg">
        <Image
          src={news.image ?? "/placeholder.png"}
          alt={news.title ?? "news image"}
          fill
          priority
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      <h1 className="text-h2 md:text-4xl font-bold text-gray-900 mb-4 text-primary">
        {news.title}{" "}
        <span className="sm:text-xl text-sm"> ({news.publishDate})</span>
      </h1>
      <h1 className=" md:text-4xl font-bold text-gray-900 mb-4 text-primary"></h1>

      <div className="prose prose-gray max-w-none">
        <p
          className="text-gray-700 leading-relaxed md:text-xl text-sm"
          dangerouslySetInnerHTML={{
            __html: news.description,
          }}
        />
      </div>
    </div>
  );
};

export default NewsDetailsPage;
