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

// ---------------- TYPES ----------------
interface NoticeData {
  id: number;
  image: string; // backend URL
}

interface NoticeFormValues {
  id: number;
  image: File | null;
}

// ---------------- COMPONENT ----------------
const Page: React.FC = () => {
  const [notices, setNotices] = useState<NoticeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<NoticeData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [loadingForm, setLoadingForm] = useState(false);

  const [viewImage, setViewImage] = useState<string | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);
  const [updated, setUpdated] = useState<boolean>(false);

  const { handleSubmit, reset, setValue } = useForm<NoticeFormValues>({
    defaultValues: { id: 0, image: null },
  });

  // ---------------- FETCH NOTICES ----------------
  useEffect(() => {
    axiosMultipartInstance
      .get("/api/notice")
      .then(res => setNotices(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [updated]);

  // ---------------- DROPZONE ----------------
  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setValue("image", file, { shouldValidate: true });

    // cleanup previous preview
    if (imagePreview) URL.revokeObjectURL(imagePreview);

    setImagePreview(URL.createObjectURL(file));
    setImageError(null);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  // ---------------- MODALS ----------------
  const openAddModal = () => {
    reset({ id: 0, image: null });
    setEditing(null);
    setImagePreview(null);
    setImageError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: NoticeData) => {
    setEditing(item);
    reset({ id: item.id, image: null });
    setImagePreview(item.image); // existing image
    setImageError(null);
    setIsModalOpen(true);
  };

  // ---------------- SUBMIT ----------------
  const onSubmit: SubmitHandler<NoticeFormValues> = async data => {
    // Validation
    if (!editing && !data.image) {
      setImageError("Please select an image.");
      return;
    }

    // **Require new image in edit mode**
    if (editing && !(data.image instanceof File)) {
      setImageError("Please change the image to update.");
      return;
    }

    setLoadingForm(true);

    try {
      const formData = new FormData();
      if (data.image instanceof File) {
        formData.append("image", data.image);
      }

      const res = editing
        ? await axiosMultipartInstance.post(
            `/api/admin/notice/${editing.id}`,
            formData,
          )
        : await axiosMultipartInstance.post("/api/admin/notice", formData);

      const updatedItem: NoticeData = res.data;

      if (editing) {
        setNotices(prev =>
          prev.map(item =>
            item.id === updatedItem.id
              ? { ...updatedItem, image: updatedItem.image || item.image }
              : item,
          ),
        );
        toast.dismiss();
        toast.success("Notice updated successfully!");
      } else {
        setNotices(prev => [...prev, updatedItem]);
        toast.dismiss();
        toast.success("Notice added successfully!");
      }

      // cleanup previous object URL if a new file was uploaded
      if (data.image instanceof File && imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      // reset form
      setIsModalOpen(false);
      reset({ id: 0, image: null });
      setEditing(null);
      setImagePreview(null);
      setImageError(null);
      setUpdated(prev => !prev);
    } catch (err) {
      console.error(err);
      toast.dismiss();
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

  const handleDelete = () => {
    if (!selectedDeleteId) return;

    axiosMultipartInstance
      .delete(`/api/admin/notice/${selectedDeleteId}`)
      .then(() => {
        setNotices(prev => prev.filter(n => n.id !== selectedDeleteId));
        toast.dismiss();
        toast.success("Deleted successfully!");
      })
      .catch(err => {
        console.log(err);
        toast.dismiss();
        toast.error("Failed to delete!");
      })
      .finally(() => {
        setDeleteDialogOpen(false);
        setSelectedDeleteId(null);
      });
  };

  // ---------------- UI ----------------
  return (
    <div className="max-w-7xl mx-auto px-2">
      <div className="flex justify-between items-center mb-6 border-b pb-2 border-primary border-b-2">
        <h1 className="text-3xl font-bold text-primary">Manage Notices</h1>
        <Button onClick={openAddModal}>Add Notice</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <NoticeCardSkeleton key={i} />
          ))
        ) : notices.length === 0 ? (
          <p>No notices available.</p>
        ) : (
          notices.map(item => (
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
                  key={item.image} // force re-render if image changed
                  src={item.image || "/placeholder.png"}
                  alt="Notice"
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

      {/* ---------------- ADD / EDIT MODAL ---------------- */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Notice" : "Add Notice"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded p-6 text-center cursor-pointer
              ${isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}
              ${imageError ? "border-red-500 bg-red-50" : ""}`}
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
                onClick={() => {
                  setIsModalOpen(false);
                  if (imagePreview) URL.revokeObjectURL(imagePreview);
                  setImagePreview(null);
                  setImageError(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* ---------------- VIEW MODAL ---------------- */}
      <Dialog
        open={isViewModalOpen}
        onOpenChange={() => setIsViewModalOpen(false)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Notice Image</DialogTitle>
          </DialogHeader>
          <div className="relative h-96 w-full">
            {viewImage && (
              <Image
                src={viewImage}
                alt="Notice"
                fill
                className="object-contain"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ---------------- DELETE MODAL ---------------- */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <p>
              Are you sure you want to delete this notice? This action cannot be
              undone.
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

export default Page;
