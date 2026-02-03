"use client";

import { AlumniData } from "@/types/aumni";
import { axiosMultipartInstance } from "@/utils/axiosinstance";
import Image from "next/image";
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

const PAGE_SIZE = 10;

const AlumniStudents: React.FC = () => {
  const [ourTeam, setOurTeam] = useState<AlumniData[]>([]);
  const [page, setPage] = useState(0);

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);

  /* ------------------ DEBOUNCE SEARCH ------------------ */
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(0);
      setOurTeam([]);
      setHasMore(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  /* ------------------ FETCH ALUMNI ------------------ */
  const fetchAlumni = useCallback(
    async (pageNumber: number) => {
      if (loading || !hasMore) return;

      setLoading(true);

      const params: Record<string, any> = {
        page: pageNumber,
        size: PAGE_SIZE,
      };

      // ✅ BACKEND-COMPATIBLE SEARCH
      if (debouncedSearch) {
        params.name = debouncedSearch;
        params.batch = debouncedSearch;
        params.workingAs = debouncedSearch;
      }

      try {
        const res = await axiosMultipartInstance.get("/api/alumni", {
          params,
        });

        const newAlumni = res.data.alumni || [];

        setOurTeam((prev) =>
          pageNumber === 0 ? newAlumni : [...prev, ...newAlumni]
        );

        setHasMore(newAlumni.length === PAGE_SIZE);
      } catch (error) {
        console.error("Failed to fetch alumni:", error);
      } finally {
        setLoading(false);
      }
    },
    [debouncedSearch, loading, hasMore]
  );

  /* ------------------ FETCH EFFECT ------------------ */
  useEffect(() => {
    fetchAlumni(page);
  }, [page, fetchAlumni]);

  /* ------------------ INFINITE SCROLL ------------------ */
  useEffect(() => {
    const handleScroll = () => {
      if (
        loading ||
        !hasMore ||
        searchInput !== debouncedSearch
      )
        return;

      const { scrollTop, scrollHeight, clientHeight } =
        document.documentElement;

      if (scrollTop + clientHeight >= scrollHeight - 100) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore, searchInput, debouncedSearch]);

  /* ------------------ SKELETON ------------------ */
  const renderSkeletons = () =>
    Array.from({ length: PAGE_SIZE }).map((_, index) => (
      <div
        key={index}
        className="w-[200px] h-[270px] bg-gray-200 animate-pulse rounded"
      />
    ));

  /* ------------------ UI ------------------ */
  return (
    <section className="py-12" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-center text-3xl font-bold mb-8">
          Our Alumni
        </h2>

        {/* Search */}
        {/* <div className="flex justify-center mb-6">
          <input
            type="text"
            placeholder="Search by name, batch, or role"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="border rounded px-4 py-2 w-full max-w-md"
          />
        </div> */}

        {/* Cards */}
        <div className="flex justify-center">
          <div className="flex flex-wrap gap-10 justify-center">
            {ourTeam.map((member, index) => (
              <div
                key={index}
                className="bg-white shadow-md w-[200px] h-[270px] relative"
              >
                {/* Image */}
                <div className="relative h-[200px]">
                  <Image
                    src={member.image ?? "/PlaceholderPerson.png"}
                    alt={member.name ?? "Alumni"}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Orange strip */}
                <div className="absolute bottom-[60px] left-0 w-full h-4 bg-orange-500 -skew-y-2" />

                {/* Content */}
                <div className="text-center p-3">
                  <h3 className="font-semibold text-black">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    <i>({member.batch})</i>
                  </p>
                </div>
              </div>
            ))}

            {loading && renderSkeletons()}
          </div>
        </div>

        {/* End Message */}
        {!hasMore && !loading && ourTeam.length > 0 && (
          <p className="text-center mt-6 text-gray-500">
            No more alumni
          </p>
        )}

        {!loading && ourTeam.length === 0 && (
          <p className="text-center mt-6 text-gray-500">
            No alumni found
          </p>
        )}
      </div>
    </section>
  );
};

export default AlumniStudents