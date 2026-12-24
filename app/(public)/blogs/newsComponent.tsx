"use client";

import Container from "@/components/sheared/Container";
import { publicBlogs } from "@/lib/publicData";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const NewsComponent = () => {
  const [search, setSearch] = useState("");
  const news = useMemo(
    () =>
      publicBlogs.filter(blog =>
        `${blog.title} ${blog.author}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    [search],
  );

  return (
    <div className="bg-gray-50">
      <section
        className="relative w-full h-[300px] bg-center bg-cover flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://www.schudio.com/wp-content/uploads/2024/08/best-class-blogs-banner.png')",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <h2 className="text-4xl font-bold mb-2">Blogs</h2>
          <div className="flex justify-center gap-2">
            <Link href="/">Home</Link>
            <span>/ Blogs</span>
          </div>
        </div>
      </section>

      <Container className="py-8 flex flex-wrap justify-between">
        <h1 className="text-h2 text-primary">Latest Blogs</h1>
        <div className="relative w-full md:w-1/2">
          <input
            type="text"
            placeholder="Search blogs by author or title"
            value={search}
            onChange={event => setSearch(event.target.value)}
            className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
        </div>
      </Container>

      <Container className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {news.length > 0 ? (
          news.map(blog => (
            <article
              key={blog.id}
              className="bg-white shadow-md rounded-xl overflow-hidden"
            >
              <div className="relative w-full h-64">
                <Image
                  src={blog.image || "/placeholder.png"}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold">{blog.title}</h3>
                <p className="text-gray-600 line-clamp-2">{blog.description}</p>
                <Link
                  href={`/blogs/${blog.id}`}
                  className="mt-4 inline-block text-secondary font-medium hover:underline"
                >
                  Read More
                </Link>
              </div>
            </article>
          ))
        ) : (
          <p className="text-gray-600">
            {search
              ? "No blog posts match your search."
              : "No blog posts are available yet."}
          </p>
        )}
      </Container>
    </div>
  );
};

export default NewsComponent;
