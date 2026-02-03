"use client";

import { NoticeCardSkeleton } from "@/components/Loading/admin/NoticeSkeleton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { axiosMultipartInstance } from "@/utils/axiosinstance";
import { Save } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";

/* ---------------- TYPES ---------------- */

interface BannerData {
  id: number;
  image: string;
}

interface BannerForm {
  id: number;
  image: File | null;
}

const Page: React.FC = () => {
  const [banner, setBanner] = useState<BannerData[]>([]);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState<BannerData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [loadingForm, setLoadingForm] = useState(false);

  const [viewImage, setViewImage] = useState<string | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);

  const { handleSubmit, reset, setValue } = useForm<BannerForm>({
    defaultValues: { id: 0, image: null },
  });

  /* ---------------- FETCH ---------------- */
  useEffect(() => {
    axiosMultipartInstance
      .get("/api/banner")
      .then(res => setBanner(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  /* ---------------- DROPZONE ---------------- */
  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setValue("image", file);
    setImagePreview(URL.createObjectURL(file));
    setImageError(null);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  /* ---------------- MODALS ---------------- */
  const openAddModal = () => {
    reset({ id: 0, image: null });
    setEditing(null);
    setImagePreview(null);
    setImageError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: BannerData) => {
    setEditing(item);
    reset({ id: item.id, image: null });
    setImagePreview(item.image); // ✅ existing image is valid
    setImageError(null);
    setIsModalOpen(true);
  };

  /* ---------------- SUBMIT ---------------- */
  const onSubmit: SubmitHandler<BannerForm> = data => {
    const hasImage = !!imagePreview || !!data.image;

    //  Image required ONLY in ADD mode
    if (!editing && !hasImage) {
      setImageError("Please select an image");
      return;
    }

    setLoadingForm(true);
    setImageError(null);

    const formData = new FormData();

    //  Only send image if user selected a new one
    if (data.image) {
      formData.append("image", data.image);
    }

    const request = editing
      ? axiosMultipartInstance.post(`/api/admin/banner/${editing.id}`, formData)
      : axiosMultipartInstance.post("/api/admin/banner", formData);

    request
      .then(res => {
        if (editing) {
          setBanner(prev =>
            prev.map(item => (item.id === editing.id ? res.data : item)),
          );
          toast.dismiss();
          toast.success("Notice edit successfully!");
        } else {
          setBanner(prev => [...prev, res.data]);
          toast.dismiss();
          toast.success("Notice added successfully!");
        }

        setIsModalOpen(false);
        reset({ id: 0, image: null });
        setEditing(null);
        setImagePreview(null);
      })
      .catch(console.error)
      .finally(() => setLoadingForm(false));
  };

  /* ---------------- DELETE ---------------- */
  const confirmDelete = (id: number) => {
    setSelectedDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (!selectedDeleteId) return;

    axiosMultipartInstance
      .delete(`/api/admin/banner/${selectedDeleteId}`)
      .then(() => {
        setBanner(prev => prev.filter(item => item.id !== selectedDeleteId));
        toast.success("Deleted successfully!");
      })
      .catch(err => {
        toast.error("Failed to delete!");
        console.log(err);
      })
      .finally(() => {
        setDeleteDialogOpen(false);
        setSelectedDeleteId(null);
      });
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="max-w-7xl mx-auto px-2">
      <div className="flex justify-between items-center mb-6 border-b pb-2 border-primary border-b-2">
        <h1 className="text-3xl font-bold text-primary">Manage Banner</h1>
        <Button onClick={openAddModal}>Add Banner</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <NoticeCardSkeleton key={i} />
          ))
        ) : banner.length === 0 ? (
          <p>No banner available.</p>
        ) : (
          banner.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div
                className="relative h-48 w-full cursor-pointer"
                onClick={() => {
                  setViewImage(item.image);
                  setIsViewModalOpen(true);
                }}
              >
                <Image
                  src={item.image || "/placeholder.png"}
                  alt="Banner"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-4 flex gap-2">
                <Button size="sm" onClick={() => openEditModal(item)}>
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => confirmDelete(item.id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ADD / EDIT MODAL */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Banner" : "Add Banner"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded p-6 text-center cursor-pointer
              ${isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}
              ${imageError && !imagePreview ? "border-red-500 bg-red-50" : ""}`}
            >
              <input disabled={loadingForm} {...getInputProps()} />
              {imagePreview ? "Image selected" : "Drag & drop image or click"}
            </div>

            {imageError && <p className="text-red-500 text-sm">{imageError}</p>}

            {imagePreview && (
              <div className="relative h-48 w-full rounded overflow-hidden">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  fill
                  className="object-cover"
                />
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
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* VIEW MODAL */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Banner Image</DialogTitle>
          </DialogHeader>
          <div className="relative h-96 w-full">
            {viewImage && (
              <Image
                src={viewImage}
                alt="Banner"
                fill
                className="object-contain"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* DELETE MODAL */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <p>This action cannot be undone.</p>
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

export default Page;
