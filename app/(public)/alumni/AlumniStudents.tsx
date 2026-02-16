"use client";

import { AlumniData } from "@/types/aumni";
import { axiosMultipartInstance } from "@/utils/axiosinstance";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

const PAGE_SIZE = 10;

const AlumniStudents: React.FC = () => {
  const [ourAlumni, setOurAlumni] = useState<AlumniData[]>([]);
  const [page, setPage] = useState(0);

  const [nameInput, setNameInput] = useState("");
  const [batchInput, setBatchInput] = useState("");
  const [roleInput, setRoleInput] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState({
    name: "",
    batch: "",
    workingAs: "",
  });

  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const [selectedAlumni, setSelectedAlumni] = useState<AlumniData | null>(null);
  const [open, setOpen] = useState(false);

  const isFetchingRef = useRef(false);

  /* ------------------ YEARS FOR DROPDOWN ------------------ */
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 40 }, (_, i) => `${currentYear - i}`);

  /* ------------------ DEBOUNCE ------------------ */
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch({
        name: nameInput.trim(),
        batch: batchInput.trim(),
        workingAs: roleInput.trim(),
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [nameInput, batchInput, roleInput]);

  /* ------------------ RESET WHEN SEARCH CHANGES ------------------ */
  useEffect(() => {
    setPage(0);
    setOurAlumni([]);
    setHasMore(true);
  }, [debouncedSearch]);

  /* ------------------ FETCH ------------------ */
  const fetchAlumni = useCallback(async () => {
    if (isFetchingRef.current || !hasMore) return;

    isFetchingRef.current = true;
    setLoading(true);

    try {
      const res = await axiosMultipartInstance.get("/api/alumni", {
        params: {
          page,
          size: PAGE_SIZE,
          ...(debouncedSearch.name && { name: debouncedSearch.name }),
          ...(debouncedSearch.batch && { batch: debouncedSearch.batch }),
          ...(debouncedSearch.workingAs && {
            workingAs: debouncedSearch.workingAs,
          }),
        },
      });

      const newAlumni = res.data.alumni || [];

      setOurAlumni(prev => (page === 0 ? newAlumni : [...prev, ...newAlumni]));

      setHasMore(newAlumni.length === PAGE_SIZE);
    } catch (error) {
      console.error("Failed to fetch alumni:", error);
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
    }
  }, [page, debouncedSearch, hasMore]);

  useEffect(() => {
    fetchAlumni();
  }, [fetchAlumni]);

  /* ------------------ INFINITE SCROLL ------------------ */
  useEffect(() => {
    const handleScroll = () => {
      if (loading || !hasMore) return;

      const { scrollTop, scrollHeight, clientHeight } =
        document.documentElement;

      if (scrollTop + clientHeight >= scrollHeight - 120) {
        setPage(prev => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  /* ------------------ SKELETON ------------------ */
  const renderSkeletons = () =>
    Array.from({ length: PAGE_SIZE }).map((_, index) => (
      <div
        key={index}
        className="w-[200px] h-[270px] bg-gray-200 animate-pulse rounded"
      />
    ));

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-3xl font-bold mb-8">Our Alumni</h2>

        {/* SEARCH AREA */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {/* Name Search */}
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search by Name"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              className="border rounded px-10 py-1.5 w-full"
            />
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
          </div>

          {/* Batch Select */}
          <Select
            value={batchInput}
            onValueChange={value => setBatchInput(value === "all" ? "" : value)}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select Batch Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Batches</SelectItem>
              {years.map(year => (
                <SelectItem key={year} value={year}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Working Role Search */}
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search by Working Role"
              value={roleInput}
              onChange={e => setRoleInput(e.target.value)}
              className="border rounded px-10 py-1.5 w-full"
            />
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
          </div>
        </div>

        {/* CARDS */}
        <div className="flex justify-center">
          <div className="flex flex-wrap gap-10 justify-center">
            {ourAlumni.map(member => (
              <div
                key={member.id}
                onClick={() => {
                  setSelectedAlumni(member);
                  setOpen(true);
                }}
                className="bg-white shadow-md w-[200px] h-[290px] relative cursor-pointer hover:scale-105 transition"
              >
                <div className="relative h-[200px]">
                  <Image
                    src={member.image ?? "/PlaceholderPerson.png"}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="absolute bottom-[80px] left-0 w-full h-4 bg-orange-500 -skew-y-2" />

                <div className="text-center p-3">
                  <h3 className="font-semibold text-black">{member.name}</h3>
                  <h3 className=" text-black">{member.workingAs} <i>({member.batch})</i></h3>
                  {/* <p className="text-sm text-gray-500">
                    <i>({member.batch})</i>
                  </p> */}
                </div>
              </div>
            ))}

            {loading && renderSkeletons()}
          </div>
        </div>

        {/* {!hasMore && !loading && ourAlumni.length > 0 && (
          <p className="text-center mt-6 text-gray-500">No more alumni</p>
        )} */}

        {!loading && ourAlumni.length === 0 && (
          <p className="text-center mt-6 text-gray-500">No alumni found</p>
        )}
      </div>

      {/* POPUP */}
      {/* <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          {selectedAlumni && (
            <>
              <DialogHeader>
                <DialogTitle className="text-center text-xl">
                  {selectedAlumni.name}
                </DialogTitle>
              </DialogHeader>

              <div className="flex flex-col items-center gap-4">
                <div className="relative w-40 h-40 rounded-full overflow-hidden border">
                  <Image
                    src={selectedAlumni.image ?? "/PlaceholderPerson.png"}
                    alt={selectedAlumni.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="text-center space-y-2">
                  <p>
                    🎓 <strong>Batch:</strong> {selectedAlumni.batch}
                  </p>
                  <p>
                    💼 <strong>Working As:</strong> {selectedAlumni.workingAs}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog> */}
    </section>
  );
};

export default AlumniStudents;
