"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { MoveRight } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { axiosMultipartInstance } from "@/utils/axiosinstance";
import { GalleryImage, GalleryResponse } from "@/types/galery";


// ---------------- COMPONENT ----------------
const GalleryComponent: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedViewImage, setSelectedViewImage] =
    useState<GalleryImage | null>(null);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const PAGE_SIZE = 10;

  // ---------------- INFINITE SCROLL ----------------
  const observer = useRef<IntersectionObserver | null>(null);

  const lastGalleryRef = useCallback(
    (node: HTMLDivElement) => {
      if (loading || loadingMore) return;
      if (observer.current) observer.current.disconnect();

      observer.current = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && hasMore) {
          fetchGallery(page + 1, true);
        }
      });

      if (node) observer.current.observe(node);
    },
    [loading, loadingMore, hasMore, page],
  );

  // ---------------- FETCH GALLERY ----------------
  const fetchGallery = async (pageNum = 0, append = false) => {
    try {
      append ? setLoadingMore(true) : setLoading(true);

      const params: Record<string, string> = {
        page: pageNum.toString(),
        size: PAGE_SIZE.toString(),
      };

      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const query = new URLSearchParams(params).toString();
      const res = await axiosMultipartInstance.get<GalleryResponse>(
        `/api/gallery?${query}`,
      );

      setGallery(prev =>
        append ? [...prev, ...res.data.galleries] : res.data.galleries,
      );

      setHasMore(!res.data.last);
      setPage(res.data.page);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load gallery");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchGallery(0);
  }, [startDate, endDate]);

  // ---------------- VIEW MODAL ----------------
  const openViewModal = (item: GalleryImage) => {
    setSelectedViewImage(item);
    setViewDialogOpen(true);
  };

  // ---------------- UI ----------------
  return (
    <div className="max-w-7xl mx-auto px-2">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 pb-2 ">
        <h1 className="text-3xl font-bold text-primary">Gallery</h1>
        <div className="flex md:flex-wrap md:justify-end gap-2 items-center mb-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="start-date">Start Date</Label>
          <Input
            id="start-date"
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
          />
        </div>

        <div className="text-slate-500 text-xl font-semibold mt-4">
          <MoveRight />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="end-date">End Date</Label>
          <Input
            id="end-date"
            type="date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
          />
        </div>
      </div>
      </div>

      {/* Date Filters */}
      

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-48 bg-gray-200 animate-pulse rounded"
              />
            ))
          : gallery.length === 0
            ? "No images found"
            : gallery.map((item, idx) => {
                const isLast = gallery.length === idx + 1;
                return (
                  <div
                    key={item.id}
                    ref={isLast ? lastGalleryRef : null}
                    className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer"
                    onClick={() => openViewModal(item)}
                  >
                    <div className="relative h-48 w-full">
                      <Image
                        src={item.url}
                        alt={item.title || "Gallery Image"}
                        fill
                        className="object-cover"
                      />
                    </div>
                    {item.title && (
                      <p className="p-2 text-sm font-medium">{item.title}</p>
                    )}
                  </div>
                );
              })}
      </div>

      {loadingMore && (
        <p className="text-center mt-4 text-sm text-muted-foreground">
          Loading more...
        </p>
      )}

      {/* ---------------- VIEW MODAL ---------------- */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {selectedViewImage?.title || "Gallery Image"}
            </DialogTitle>
          </DialogHeader>

          {selectedViewImage && (
            <div className="relative h-96 w-full">
              <Image
                src={selectedViewImage.url}
                alt={selectedViewImage.title || "Gallery"}
                fill
                className="object-contain"
              />
            </div>
          )}

          <DialogFooter>
            {/* <Button onClick={() => setViewDialogOpen(false)}>Close</Button> */}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GalleryComponent;
