"use client";

import { publicBlogs } from "@/lib/publicData";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

const NewsDetailsPage = () => {
  const params = useParams<{ id: string }>();
  const news = publicBlogs.find(blog => String(blog.id) === params.id);

  if (!news) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-xl font-semibold text-gray-700">Blog not found</p>
        <p className="text-gray-500 mt-2">
          This post is not part of the static school content.
        </p>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 py-14">
      <Button asChild className="mb-6">
        <Link href="/blogs">
          <ArrowLeft aria-hidden="true" />
          Back to Blogs
        </Link>
      </Button>
      <div className="relative w-full h-[420px] rounded-2xl overflow-hidden mb-8 shadow-lg">
        <Image
          src={news.image || "/placeholder.png"}
          alt={news.title}
          fill
          priority
          className="object-cover"
        />
      </div>
      <h1 className="text-h2 md:text-4xl font-bold text-primary mb-4">
        {news.title}
      </h1>
      <div className="prose prose-gray max-w-none">
        {news.description.split(/\n\s*\n/).map((paragraph, index) => (
          <p
            key={index}
            className="text-gray-700 leading-relaxed md:text-xl text-sm"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
};

export default NewsDetailsPage;
