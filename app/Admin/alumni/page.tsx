"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { useForm, SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  axiosAuthInstance,
  axiosMultipartInstance,
} from "@/utils/axiosinstance";
import { Skeleton } from "@/components/ui/skeleton";
import { Eye, Pencil, Save, Search, Trash2 } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import toast from "react-hot-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// ---------------- ZOD Schema ----------------
const alumniSchema = z.object({
  name: z.string().min(2, "Name is required"),
  batch: z.string().min(2, "Batch is required"),
  workingAs: z.string().min(2, "Working As is required"),
  image: z.any().optional(),
});

type AlumniFormData = z.infer<typeof alumniSchema>;

// ---------------- Alumni Type ----------------
interface AlumniData extends AlumniFormData {
  id: number;
}

// ---------------- Pagination Type ----------------
interface AlumniResponse {
  first: boolean;
  last: boolean;
  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
  numberOfElements: number;
  alumni: AlumniData[];
}

// ---------------- Component ----------------
const AdminAlumniPage: React.FC = () => {
  const [alumniList, setAlumniList] = useState<AlumniData[]>([]);
  const [editing, setEditing] = useState<AlumniData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingForm, setLoadingForm] = useState<boolean>(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const size = 10; // page size

  // View modal state
  const [viewItem, setViewItem] = useState<AlumniData | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<AlumniFormData>({
    resolver: zodResolver(alumniSchema),
    defaultValues: { name: "", batch: "", workingAs: "", image: "" },
  });

  // ---------------- Drag & Drop ----------------
  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setValue("image", acceptedFiles[0] as any);
      setImagePreview(URL.createObjectURL(acceptedFiles[0]));
      setImageError(null);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  /* ------------------ YEARS FOR DROPDOWN ------------------ */
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 40 }, (_, i) => `${currentYear - i}`);

  // ---------------- Search ----------------
  const [nameInput, setNameInput] = useState("");
  const [batchInput, setBatchInput] = useState("all");
  const [roleInput, setRoleInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState({
    name: "",
    batch: "",
    workingAs: "",
  });

  // Debounce search inputs
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch({
        name: nameInput.trim(),
        batch: batchInput === "all" ? "" : batchInput,
        workingAs: roleInput.trim(),
      });
      setPage(0);
    }, 500);

    return () => clearTimeout(timer);
  }, [nameInput, batchInput, roleInput]);

  // ---------------- Fetch Alumni ----------------
  const fetchAlumni = useCallback(
    async (pageNumber: number) => {
      setLoading(true);
      try {
        const params: Record<string, any> = {
          page: pageNumber,
          size,
          ...debouncedSearch,
        };

        const res = await axiosMultipartInstance.get<AlumniResponse>(
          "/api/admin/alumni",
          { params },
        );

        setAlumniList(res.data.alumni);
        setPage(res.data.page);
        setTotalPages(res.data.totalPages);
      } catch (err) {
        console.error("Failed to fetch alumni:", err);
      } finally {
        setLoading(false);
      }
    },
    [debouncedSearch],
  );

  useEffect(() => {
    fetchAlumni(page);
  }, [fetchAlumni, page]);
  useEffect((): void => {
    const fetchInitialAlumni = async (): Promise<void> => {
      try {
        await fetchAlumni(0);
      } catch (err) {
        console.error("Failed to fetch initial alumni:", err);
      }
    };

    fetchInitialAlumni();
  }, []);

  // ---------------- Add / Edit ----------------
  const openAddModal = () => {
    reset({ name: "", batch: "", workingAs: "", image: "" });
    setEditing(null);
    setImagePreview(null);
    setImageError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (alumni: AlumniData) => {
    setEditing(alumni);
    reset(alumni);
    if (typeof alumni.image === "string") setImagePreview(alumni.image);
    setImageError(null);
    setIsModalOpen(true);
  };

  const onSubmit: SubmitHandler<AlumniFormData> = async data => {
    // If adding, image is required
    if (!editing && !data.image) {
      setImageError("Please select an image.");
      return;
    }

    // If editing, image is optional if existing preview exists
    if (editing && !data.image && !imagePreview) {
      setImageError("Please select an image.");
      return;
    }

    setLoadingForm(true);
    try {
      if (editing) {
        // ---------------- Edit ----------------
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("batch", data.batch);
        formData.append("workingAs", data.workingAs);

        if (data.image instanceof File) {
          formData.append("image", data.image);
        }

        await axiosMultipartInstance.post(
          `/api/admin/alumni/${editing.id}`,
          formData,
        );

        setAlumniList(prev =>
          prev.map(a =>
            a.id === editing.id
              ? {
                  ...a,
                  name: data.name,
                  batch: data.batch,
                  workingAs: data.workingAs,
                  image: data.image instanceof File ? imagePreview : a.image,
                }
              : a,
          ),
        );
      } else {
        // ---------------- Add ----------------
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("batch", data.batch);
        formData.append("workingAs", data.workingAs);
        if (data.image instanceof File) formData.append("image", data.image);

        await axiosMultipartInstance.post("/api/admin/alumni", formData);
        fetchAlumni(0);
      }

      setIsModalOpen(false);
      reset({ name: "", batch: "", workingAs: "", image: "" });
      setEditing(null);
      setImagePreview(null);
      setImageError(null);
    } catch (err) {
      console.error("Failed to save alumni:", err);
      toast.error("Failed to save alumni!");
    } finally {
      setLoadingForm(false);
    }
  };

  /* ---------------- DELETE ---------------- */
  const confirmDelete = (id: number) => {
    setSelectedDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (!selectedDeleteId) return;
    axiosMultipartInstance
      .delete(`/api/admin/alumni/${selectedDeleteId}`)
      .then(() => {
        setAlumniList(prev => prev.filter(a => a.id !== selectedDeleteId));
        toast.dismiss();
        toast.success("Teacher deleted successfully!");
      })
      .catch(err => {
        console.log(err);
        toast.dismiss();
        toast.error("Failed to delete!");
      })
      .finally(() => setDeleteDialogOpen(false));
  };

  // ---------------- Pagination ----------------
  const handlePrev = () => {
    if (page > 0) fetchAlumni(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages - 1) fetchAlumni(page + 1);
  };

  return (
    <div className="px-2 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6 pb-2 border-primary border-b-2">
        <h1 className="text-h3 font-bold text-primary">Manage Alumni</h1>
        <Button onClick={openAddModal}>Add Alumni</Button>
      </div>
      {/* ---------------- Search Inputs ---------------- */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {/* Name */}
        <div className="relative w-full">
          <Input
            placeholder="Search by Name"
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            className="pl-10"
          />
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
        </div>

        {/* Batch */}
        <div className="relative w-full max-h-20">
          <Select value={batchInput} onValueChange={val => setBatchInput(val)}>
            <SelectTrigger className="w-full ">
              <div className="flex items-center justify-between">
                <SelectValue placeholder="Select Batch Year" />
                {/* <Search className="text-gray-400 ml-2" size={18} /> */}
              </div>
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
        </div>

        {/* Working Role */}
        <div className="relative w-full">
          <Input
            placeholder="Search by Working Role"
            value={roleInput}
            onChange={e => setRoleInput(e.target.value)}
            className="pl-10"
          />
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={18}
          />
        </div>
      </div>

      {/* ---------------- Table ---------------- */}
      <div className="overflow-x-auto border rounded-lg scrollbar-thin">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>S.N</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Batch</TableHead>
              <TableHead>Working As</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              // Skeleton loader
              Array.from({ length: 6 }).map((_, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Skeleton className="h-5 w-5 rounded-md bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-10 w-10 rounded-full bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-24 bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-20 bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-16 bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-8 w-32 bg-gray-300" />
                  </TableCell>
                </TableRow>
              ))
            ) : alumniList.length > 0 ? (
              // Alumni rows
              alumniList.map((alumni, index) => (
                <TableRow
                  key={alumni.id}
                  className={`${
                    index % 2 === 0 ? "bg-gray-200 " : "bg-white"
                  } text-[16px]`}
                >
                  <TableCell>{page * size + index + 1}</TableCell>
                  <TableCell>
                    <Image
                      src={alumni.image ?? "/placeholder.png"}
                      alt={alumni.name.slice(0, 1) ?? "Alumni Image"}
                      width={60}
                      height={90}
                      className="rounded-full text-[18px] text-center object-contain bg-gray-100 max-h-12"
                    />
                  </TableCell>
                  <TableCell>{alumni.name}</TableCell>
                  <TableCell>{alumni.batch}</TableCell>
                  <TableCell>{alumni.workingAs}</TableCell>
                  <TableCell className="text-center flex justify-center space-x-2">
                    {/* View */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline" // outline for border
                          className="p-2 hover:bg-blue-100 hover:text-blue-600"
                          onClick={() => {
                            setViewItem(alumni);
                            setViewDialogOpen(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-2">
                        View
                      </PopoverContent>
                    </Popover>

                    {/* Edit */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="p-2 hover:bg-yellow-100 hover:text-yellow-600"
                          onClick={() => openEditModal(alumni)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-2">
                        Edit
                      </PopoverContent>
                    </Popover>

                    {/* Delete */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="p-2 border-red-500 text-red-500 hover:bg-red-100 hover:text-red-600"
                          onClick={() => confirmDelete(alumni.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-2">
                        Delete
                      </PopoverContent>
                    </Popover>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              // No alumni found
              <TableRow>
                <TableCell colSpan={6} className="text-center py-4">
                  No alumni found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* ---------------- Pagination Buttons ---------------- */}
      <div className="flex justify-end gap-2 mt-4">
        <Button onClick={handlePrev} disabled={page === 0}>
          Previous
        </Button>
        <span className="px-2 py-1 border rounded">
          {page + 1} / {totalPages}
        </span>
        <Button onClick={handleNext} disabled={page + 1 >= totalPages}>
          Next
        </Button>
      </div>

      {/* ---------------- Add/Edit Modal ---------------- */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md overflow-y-auto max-h-[500px] scrollbar-thin">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Alumni" : "Add Alumni"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
            <Input {...register("name")} placeholder="Name" />
            {errors.name && (
              <p className="text-red-500 text-sm -mt-4">
                {errors.name.message}
              </p>
            )}

            <Input {...register("batch")} placeholder="Batch" />
            {errors.batch && (
              <p className="text-red-500 text-sm -mt-4">
                {errors.batch.message}
              </p>
            )}

            <Input {...register("workingAs")} placeholder="Working As" />
            {errors.workingAs && (
              <p className="text-red-500 -mt-4 text-sm">
                {errors.workingAs.message}
              </p>
            )}

            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded p-6 text-center cursor-pointer transition-colors duration-200
                ${isDragActive ? "border-blue-500 bg-blue-50" : ""}
                ${
                  imageError
                    ? "border-red-500 bg-red-50"
                    : !isDragActive
                      ? "border-gray-300"
                      : ""
                }
              `}
            >
              <input {...getInputProps()} />
              {isDragActive
                ? "Drop the image here..."
                : "Drag & drop an image or click to select"}
            </div>
            {errors.image && (
              <p className="text-red-500 text-sm -mt-4">
                {errors.image.message?.toString()}
              </p>
            )}

            {imagePreview && (
              <div className="w-full h-48 relative mt-2 rounded overflow-hidden">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  fill
                  className="object-contain"
                />
              </div>
            )}

            <div className="flex gap-4 mt-4">
              <Button
                type="submit"
                className="bg-primary hover:bg-primary/90 flex items-center gap-1 justify-center"
                disabled={loadingForm} // disable while loading
              >
                {loadingForm ? (
                  <span className="flex items-center gap-1">
                    <Save className="animate-spin" />
                    {editing ? "Updating..." : "Saving..."}
                  </span>
                ) : editing ? (
                  <span className="flex items-center gap-1">
                    <Save />
                    Update
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Save />
                    Save
                  </span>
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsModalOpen(false);
                  setImageError(null);
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* DELETE MODAL */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <p>
              Are you sure you want to delete this Teacher? This action cannot
              be undone.
            </p>
          </DialogHeader>
          <DialogFooter className="flex justify-end gap-2">
            <Button
              type="button"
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

      {/* view model */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto scrollbar-thin">
          <DialogHeader>
            <DialogTitle className="hidden">{viewItem?.name}</DialogTitle>
            {/* <DialogDescription>Full details of this entry</DialogDescription> */}
          </DialogHeader>
          {viewItem && (
            <div className="flex flex-col gap-2 mt-4">
              {viewItem.image && (
                <div className="w-40 h-40 relative border rounded overflow-hidden">
                  <Image
                    src={viewItem.image ?? "/placeholder.png"}
                    alt={`event-image`}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {viewItem.name && (
                <p className="text-sm text-gray-500">
                  Name: <span className="text-gray-800">{viewItem.name}</span>
                </p>
              )}
              {viewItem.batch && (
                <p className="text-sm text-gray-500">
                  Batch: <span className="text-gray-800">{viewItem.batch}</span>
                </p>
              )}
              {viewItem.workingAs && (
                <p className="text-sm text-gray-500">
                  Working as:{" "}
                  <span className="text-gray-800">{viewItem.workingAs}</span>
                </p>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminAlumniPage;
