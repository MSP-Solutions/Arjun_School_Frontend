"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useDropzone } from "react-dropzone";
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
import { MoveRight, Save } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { axiosMultipartInstance } from "@/utils/axiosinstance";
import {
  GalleryFormValues,
  GalleryImage,
  GalleryResponse,
  PreviewImage,
} from "@/types/galery";

// ---------------- COMPONENT ----------------
const GalleryPage: React.FC = () => {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [editing, setEditing] = useState<GalleryImage | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);
  const [loadingForm, setLoadingForm] = useState(false);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedViewImage, setSelectedViewImage] =
    useState<GalleryImage | null>(null);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [updated, setUpdated] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [previewImages, setPreviewImages] = useState<PreviewImage[]>([]);

  const { handleSubmit, reset, setValue, watch, register } =
    useForm<GalleryFormValues>({
      defaultValues: { title: "", images: [] },
    });

  const watchImages = watch("images");

  // ---------------- INFINITE SCROLL ----------------
  const observer = useRef<IntersectionObserver | null>(null);
  const lastGalleryRef = useCallback(
    (node: HTMLDivElement) => {
      if (loading || loadingMore) return;
      if (observer.current) observer.current.disconnect();
      observer.current = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting && hasMore) {
          loadMoreGallery();
        }
      });
      if (node) observer.current.observe(node);
    },
    [loading, loadingMore, hasMore],
  );
  const PAGE_SIZE = 10;

  const fetchGallery = async (pageNum = 0, append = false) => {
    try {
      if (append) setLoadingMore(true);
      else setLoading(true);

      const params: Record<string, string> = {
        page: pageNum.toString(),
        size: PAGE_SIZE.toString(),
      };
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const query = new URLSearchParams(params).toString();
      const url = `/api/gallery?${query}`;

      const res = await axiosMultipartInstance.get<GalleryResponse>(url);

      if (append) setGallery(prev => [...prev, ...res.data.galleries]);
      else setGallery(res.data.galleries);

      setHasMore(!res.data.last);
      setPage(res.data.page);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch gallery");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchGallery(0);
  }, [updated, startDate, endDate]);

  const loadMoreGallery = () => {
    if (hasMore) fetchGallery(page + 1, true);
  };

  // ---------------- DROPZONE ----------------
  const onDrop = (acceptedFiles: File[]) => {
    if (!acceptedFiles || acceptedFiles.length === 0) return;

    const newPreviews: PreviewImage[] = acceptedFiles.map(file => ({
      file,
      url: URL.createObjectURL(file),
    }));

    const totalImages = previewImages.length + newPreviews.length;

    if (!editing && totalImages > 10) {
      setImageError("You can select up to 10 images at a time.");
      return;
    }

    if (editing && totalImages > 1) {
      setImageError("You can only select one image in edit mode.");
      return;
    }

    setPreviewImages(prev => [...prev, ...newPreviews]);
    setValue("images", [...watchImages, ...acceptedFiles], {
      shouldValidate: true,
    });
    setImageError(null);
  };

  const removePreviewImage = (index: number) => {
    const removed = previewImages[index];
    const updated = [...previewImages];
    updated.splice(index, 1);
    setPreviewImages(updated);

    if (removed.file) {
      const updatedFiles = watchImages.filter(f => f !== removed.file);
      setValue("images", updatedFiles, { shouldValidate: true });
    }

    if (removed.existing && editing) {
      setEditing(prev => (prev ? { ...prev, url: "" } : null));
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    multiple: !editing, // Only allow single image in edit mode
  });

  // ---------------- MODALS ----------------
  const openAddModal = () => {
    reset({ title: "", images: [] });
    setEditing(null);
    setImageError(null);
    setPreviewImages([]);
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryImage) => {
    setEditing(item);
    reset({ title: item.title || "", images: [] });
    setPreviewImages(item.url ? [{ url: item.url, existing: true }] : []);
    setImageError(null);
    setIsModalOpen(true);
  };

  const openViewModal = (item: GalleryImage) => {
    setSelectedViewImage(item);
    setViewDialogOpen(true);
  };

  // ---------------- SUBMIT ----------------
  const onSubmit: SubmitHandler<GalleryFormValues> = async data => {
    // ---------------- VALIDATION ----------------
    if (!editing && previewImages.length === 0) {
      setImageError("Please select at least one image.");
      return;
    }

    if (editing && previewImages.length > 1) {
      setImageError("You can only select one image in edit mode.");
      return;
    }

    setLoadingForm(true);
    try {
      const formData = new FormData();
      formData.append("title", data.title || "");

      // ---------------- EDIT MODE ----------------
      if (editing) {
        // Only append new image if user selected one
        if (previewImages[0]?.file) {
          formData.append("image", previewImages[0].file);
        }

        const res = await axiosMultipartInstance.post<GalleryImage>(
          `/api/admin/gallery/${editing.id}`,
          formData,
        );

        // Update the gallery state
        setGallery(prev =>
          prev.map(img => (img.id === editing.id ? res.data : img)),
        );
        setUpdated(prev => !prev)
        toast.dismiss();
        toast.success("Gallery updated successfully!");
      }
      // ---------------- ADD MODE ----------------
      else {
        previewImages.forEach(img => {
          if (img.file) formData.append("images", img.file);
        });

        const res = await axiosMultipartInstance.post<GalleryImage[]>(
          "/api/admin/gallery",
          formData,
        );

        if (Array.isArray(res.data)) {
          setGallery(prev => [...prev, ...res.data]);
        }
        setUpdated(prev => !prev);
        toast.dismiss();
        toast.success("Gallery images added successfully!");
      }

      // ---------------- RESET FORM ----------------
      reset({ title: "", images: [] });
      setPreviewImages([]);
      setEditing(null);
      setImageError(null);
      setIsModalOpen(false);
    } catch (err: any) {
      console.error(err);
      toast.error(editing ? "Failed to update" : "Failed to create");
    } finally {
      setLoadingForm(false);
    }
  };

  // ---------------- DELETE ----------------
  const confirmDelete = (id: number) => {
    setSelectedDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedDeleteId) return;
    try {
      await axiosMultipartInstance.delete(
        `/api/admin/gallery/${selectedDeleteId}`,
      );
      setGallery(prev => prev.filter(g => g.id !== selectedDeleteId));
      toast.success("Deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete!");
    } finally {
      setDeleteDialogOpen(false);
      setSelectedDeleteId(null);
    }
  };

  // ---------------- UI ----------------
  return (
    <div className="max-w-7xl mx-auto px-2">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 border-b pb-2 border-primary border-b-2 gap-4">
        <h1 className="text-3xl font-bold text-primary">Gallery</h1>
        <div className="flex flex-wrap gap-2 items-center">
          <Button onClick={openAddModal}>Add Images</Button>
        </div>
      </div>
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

        {/* Arrow in the middle */}
        <div className="text-slate-500 dark:text-slate-300 text-xl font-semibold mt-4">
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

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 bg-gray-200 animate-pulse rounded" />
            ))
          : gallery.length === 0
            ? "No images yet"
            : gallery.map((item, idx) => {
                const isLast = gallery.length === idx + 1;
                return (
                  <div
                    key={idx}
                    ref={isLast ? lastGalleryRef : null}
                    className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer"
                    onClick={() => openViewModal(item)}
                  >
                    <div className="relative h-48 w-full">
                      <Image
                        src={item.url ?? "/placeholder.png"}
                        alt="Gallery"
                        fill
                        className="object-cover"
                      />
                    </div>
                    {item.title && <p className="p-2">{item.title}</p>}
                    <div className="p-4 flex gap-2">
                      <Button
                        size="sm"
                        onClick={e => {
                          e.stopPropagation();
                          openEditModal(item);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={e => {
                          e.stopPropagation();
                          confirmDelete(item.id);
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                );
              })}
      </div>

      {loadingMore && <p className="text-center mt-4">Loading more...</p>}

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
            <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ---------------- ADD/EDIT MODAL ---------------- */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit Gallery" : "Add Gallery Images"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <input
              type="text"
              placeholder="Title (optional)"
              className="w-full border rounded p-2"
              {...register("title")}
            />

            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded p-6 text-center cursor-pointer
                ${isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}
                ${imageError ? "border-red-500 bg-red-50" : ""}`}
            >
              <input disabled={loadingForm} {...getInputProps()} />
              {previewImages.length > 0
                ? `${previewImages.length} image(s) selected`
                : "Drag & drop image(s) or click"}
            </div>

            {imageError && <p className="text-red-500 text-sm">{imageError}</p>}

            {/* Multi-image preview */}
            {previewImages.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                {previewImages.map((img, index) => (
                  <div
                    key={index}
                    className="relative h-24 w-full rounded overflow-hidden border"
                  >
                    <Image
                      src={img.url}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePreviewImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={loadingForm}
                className="flex gap-1"
              >
                <Save className={loadingForm ? "animate-spin" : ""} />
                {editing ? "Update" : "Save"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsModalOpen(false);
                  setPreviewImages([]);
                  setImageError(null);
                  reset({ title: "", images: [] });
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* ---------------- DELETE MODAL ---------------- */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <p>
              Are you sure you want to delete this gallery image? This action
              cannot be undone.
            </p>
          </DialogHeader>
          <DialogFooter className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GalleryPage;
