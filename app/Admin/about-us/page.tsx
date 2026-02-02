"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { useDropzone } from "react-dropzone";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import AddEditAboutus from "./AddEditAboutus";
import { axiosInstance, axiosMultipartInstance } from "@/utils/axiosinstance";
import AdminAboutLoading from "@/components/Loading/admin/AdminAboutLoading";
import toast from "react-hot-toast";
import { AboutData } from "@/types/about";

const AdminAboutPage: React.FC = () => {
  const [aboutList, setAboutList] = useState<AboutData[]>([]);
  const [loading, setLoading] = useState(true);

  const [editing, setEditing] = useState<AboutData | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [update, setUpdate] = useState(false);

  // Delete dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);

  // View modal state
  const [viewItem, setViewItem] = useState<AboutData | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  // React Hook Form (for Dropzone only)
  const { setValue } = useForm<AboutData>();

  // Dropzone
  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setValue("image", acceptedFiles[0] as any);
      setImagePreview(URL.createObjectURL(acceptedFiles[0]));
    }
  };
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  // Open Add Modal
  const openAddModal = () => {
    setEditing(undefined);
    setImagePreview(null);
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (item: AboutData) => {
    setEditing(item);
    if (typeof item.image === "string") setImagePreview(item.image);
    setIsModalOpen(true);
  };

  // Delete confirmation
  const confirmDelete = (id: number) => {
    setSelectedDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (selectedDeleteId === null) return;

    axiosMultipartInstance
      .delete(`/api/admin/about/${selectedDeleteId}`)
      .then(() => {
        setAboutList(prev => prev.filter(item => item.id !== selectedDeleteId));
        setSelectedDeleteId(null);
        setDeleteDialogOpen(false);
        toast.dismiss();
        toast.success("Deleted successfully.");
      })
      .catch(err => {
        console.error("Failed to delete About Us:", err);
        toast.dismiss();
        toast.error("Failed to delete. Please try again.");
      });
  };

  // Fetch About Us list
  useEffect(() => {
    axiosInstance
      .get("/api/about")
      .then(res => {
        setAboutList(res?.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch About Us:", err);
        setLoading(false);
      });
  }, [update]);

  return (
    <div className="md:px-2 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-4 border-b pb-2 border-primary border-b-2 border-b pb-2 border-primary border-b-2">
        <h1 className="text-h3 font-bold text-primary">Manage About Us</h1>
        <Button onClick={openAddModal}>Add About Us</Button>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <AdminAboutLoading key={index} />
          ))
        ) : aboutList.length === 0 ? (
          <p>No About Us entries found.</p>
        ) : (
          aboutList?.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col cursor-pointer"
              onClick={() => {
                setViewItem(item);
                setViewDialogOpen(true);
              }}
            >
              <div className="relative h-48 w-full">
                <Image
                  src={
                    typeof item?.image === "string"
                      ? item?.image
                      : "/placeholder.png"
                  }
                  alt={item?.title ?? "about image"}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-lg font-bold mb-2">{item?.title}</h3>
                <p
                  className="text-gray-600 mb-4 flex-1 line-clamp-2"
                  dangerouslySetInnerHTML={{
                    __html: item.description,
                  }}
                />
                <div className="flex gap-2 mt-auto">
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary/90"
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
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[600px] overflow-y-auto max-h-[600px] scrollbar-thin">
          <DialogHeader>
            <DialogTitle className="text-primary">
              {editing ? "Edit About Us" : "Add About Us"}
            </DialogTitle>
          </DialogHeader>
          <AddEditAboutus
            editing={editing}
            imagePreview={imagePreview}
            setImagePreview={setImagePreview}
            onSuccess={(item: AboutData) => {
              if (editing) {
                setAboutList(prev =>
                  prev?.map(i => (i?.id === item?.id ? item : i)),
                );
              } else {
                setAboutList(prev => [item, ...prev]);
              }
            }}
            onClose={() => setIsModalOpen(false)}
            // getRootProps={getRootProps}
            // getInputProps={getInputProps}
            setUpdate={setUpdate}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this entry? This action cannot be
              undone.
            </DialogDescription>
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

      {/* View Details Modal */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto scrollbar-thin">
          <DialogHeader>
            <DialogTitle>{viewItem?.title}</DialogTitle>
            <DialogDescription>Full details of this entry</DialogDescription>
          </DialogHeader>
          {viewItem && (
            <div className="flex flex-col gap-4 mt-4">
              <div className="relative w-full h-64 rounded overflow-hidden">
                <Image
                  src={
                    typeof viewItem?.image === "string"
                      ? viewItem?.image
                      : "/placeholder.png"
                  }
                  alt={viewItem?.title ?? "about image"}
                  fill
                  className="object-cover"
                />
              </div>
              {viewItem?.title && (
                <p className="text-sm text-gray-500">
                  Title: {viewItem?.title}
                </p>
              )}
              <p
                className="text-gray-600 mb-4 flex-1 "
                dangerouslySetInnerHTML={{
                  __html: viewItem.description,
                }}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminAboutPage;
