"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDropzone } from "react-dropzone";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { axiosMultipartInstance } from "@/utils/axiosinstance";
import { Skeleton } from "@/components/ui/skeleton";
import { PageResponse, TeacherData } from "@/types/teacher";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import toast from "react-hot-toast";
import { FiSearch } from "react-icons/fi";
import { Eye, Pencil, Save, Trash2 } from "lucide-react";
import { PopoverContent } from "@radix-ui/react-popover";
import { Popover, PopoverTrigger } from "@/components/ui/popover";

/* ------------------- ZOD SCHEMA ------------------- */
const teacherSchema = z.object({
  name: z.string().nonempty("Name is required"),
  subject: z.string().nonempty("Subject is required"),
  teacher_role: z.string().nonempty("Teacher role is required"),
  teachingClasses: z.string(),
  imageUrl: z.any().optional(),
});

type TeacherFormValues = z.infer<typeof teacherSchema>;

const AdminTeacherPage = () => {
  const [teachers, setTeachers] = useState<TeacherData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [editing, setEditing] = useState<TeacherData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);

  const [loadingForm, setLoadingForm] = useState(false);

  // View modal state
  const [viewItem, setViewItem] = useState<TeacherData | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);

  // Pagination + search
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);

  /* ------------------- REACT HOOK FORM ------------------- */
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    watch,
    formState: { errors },
  } = useForm<TeacherFormValues>({
    resolver: zodResolver(teacherSchema),
  });

  const selectedRole = watch("teacher_role");
  /* ---------------- FETCH TEACHERS ---------------- */
  const fetchTeachers = () => {
    axiosMultipartInstance
      .get<PageResponse>(`/api/teacher?name=${search}&page=${page}&size=${size}`)
      .then(res => {
        setLoading(false);
        const data = res.data;
        setTeachers(data?.teachers ?? []);
        setTotalPages(data?.totalPages ?? 0);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        setTeachers([]);
        setTotalPages(0);
      });
  };

  useEffect(() => {
    fetchTeachers();
  }, [search, page, size]);

  /* ---------------- IMAGE DROPZONE ---------------- */
  const onDrop = (files: File[]) => {
    if (!files.length) return;

    const file = files[0];

    // Validate file type
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setImageError("Only JPG/PNG images are allowed");
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10_000_000) {
      setImageError("File size must be less than 10MB");
      return;
    }

    setValue("imageUrl", file); // RHF state
    setImagePreview(URL.createObjectURL(file));
    setImageError(null); // clear error
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  /* ---------------- ADD / EDIT ---------------- */
  const openAddModal = () => {
    reset({
      name: "",
      subject: "",
      teacher_role: "",
      teachingClasses: "",
      imageUrl: undefined,
    });
    setEditing(null);
    setImagePreview(null);
    setImageError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: TeacherData) => {
    reset({
      name: item.name,
      subject: item.subject,
      teacher_role: item.teacher_role,
      teachingClasses: item.teachingClasses,
      imageUrl: undefined, // Reset for new upload
    });
    setEditing(item);
    setImagePreview(item.image as string);
    setImageError(null);
    setIsModalOpen(true);
  };

  const onSubmit = (data: TeacherFormValues) => {
    // Require image only in add mode
    if (!data.imageUrl && !editing) {
      setImageError("Image is required");
      return;
    }

    setLoadingForm(true);
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("subject", data.subject);
    formData.append("teacher_role", data.teacher_role);
    formData.append("teachingClasses", data.teachingClasses);
    formData.append("image", data.imageUrl);

    const request = editing
      ? axiosMultipartInstance.post(`/api/admin/teacher/${editing.id}`, formData)
      : axiosMultipartInstance.post("/api/admin/teacher/", formData);

    request
      .then(() => {
        fetchTeachers();
        toast.dismiss();
        toast.success("Teacher Saved Successfully!");
      })
      .catch(err => {
        console.log(err);
        toast.dismiss();
        toast.error("Failed to save teacher!");
      })
      .finally(() => {
        setIsModalOpen(false);
        setLoadingForm(false);
        setEditing(null);
        setImagePreview(null);
      });
  };

  /* ---------------- DELETE ---------------- */
  const confirmDelete = (id: number) => {
    setSelectedDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (!selectedDeleteId) return;
    axiosMultipartInstance
      .delete(`/api/admin/teacher/${selectedDeleteId}`)
      .then(() => {
        fetchTeachers();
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

  /* ---------------- UI ---------------- */
  return (
    <div className="max-w-7xl mx-auto px-2">
      <div className="flex justify-between items-center mb-4 border-b pb-2 border-primary border-b-2">
        <h1 className="text-h3 font-bold text-primary">Manage Teachers</h1>
        <Button onClick={openAddModal}>Add Teacher</Button>
      </div>

      {/* SEARCH */}
      <div className="relative mb-4 max-w-sm">
        <Input
          placeholder="Search by name"
          value={search}
          onChange={e => {
            setPage(0);
            setSearch(e.target.value);
          }}
          className="pr-10" // Add padding right for the icon
        />
        <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto border rounded-lg">
        <Table className="border border-rounded-lg">
          <TableHeader>
            <TableRow>
              <TableHead>S.N</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Teacher Role</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Class</TableHead>
              <TableHead className="text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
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
            ) : teachers.length > 0 ? (
              teachers
                .slice() // create a shallow copy so we don’t mutate the original
                .sort((a, b) => {
                  const priorityRoles = [
                    "DIRECTOR",
                    "CHAIRMAN",
                    "FOUNDER-TRUSTEE",
                  ];

                  const aPriority = priorityRoles.includes(a.teacher_role)
                    ? 0
                    : 1;
                  const bPriority = priorityRoles.includes(b.teacher_role)
                    ? 0
                    : 1;

                  return aPriority - bPriority; // roles in priorityRoles come first
                })
                .map((t, index) => (
                  <TableRow
                    key={t.id}
                    className={`${index % 2 === 0 ? "bg-gray-200" : "bg-white"} text-[16px]`}
                  >
                    <TableCell>
                      {teachers.indexOf(t) + 1 + page * size}
                    </TableCell>
                    <TableCell>
                      <Image
                        src={t.image ?? "/placeholder.png"}
                        alt={t.name.slice(0, 3) ?? "Teacher Image"}
                        width={50}
                        height={50}
                        className="rounded max-h-10 object-contain bg-gray-200"
                      />
                    </TableCell>
                    <TableCell>{t.name}</TableCell>
                    <TableCell>{t.teacher_role}</TableCell>
                    <TableCell>{t.subject}</TableCell>
                    <TableCell>{t.teachingClasses}</TableCell>

                    <TableCell className="text-center flex justify-center space-x-2">
                      {/* View */}
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline" // outline for border
                            className="p-2 hover:bg-blue-100 hover:text-blue-600"
                            onClick={() => {
                              setViewItem(t);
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
                            onClick={() => openEditModal(t)}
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
                            onClick={() => confirmDelete(t.id)}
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
              <TableRow>
                <TableCell colSpan={6} className="text-center">
                  No teachers found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-end gap-2 mt-4">
        <Button disabled={page === 0} onClick={() => setPage(p => p - 1)}>
          Prev
        </Button>
        <Button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </Button>
      </div>

      {/* ADD / EDIT MODAL */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px] overflow-y-auto max-h-[500px] scrollbar-thin">
          <DialogHeader>
            <DialogTitle className="text-primary">
              {editing ? "Edit Teacher" : "Add Teacher"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name")} placeholder="Name" />
            {errors.name && (
              <p className="text-red-500 text-sm -mt-4">
                {errors.name.message}
              </p>
            )}

            <Input {...register("subject")} placeholder="Subject" />
            {errors.subject && (
              <p className="text-red-500 text-sm -mt-4">
                {errors.subject.message}
              </p>
            )}
            {selectedRole === "TEACHER" && (
              <>
                <Input
                  {...register("teachingClasses", {
                    required: "Teaching classes is required",
                  })}
                  placeholder="Teaching Classes"
                />

                {errors.teachingClasses && (
                  <p className="text-red-500 text-sm -mt-4">
                    {errors.teachingClasses.message}
                  </p>
                )}
              </>
            )}

            <Controller
              name="teacher_role"
              control={control}
              rules={{ required: "Teacher role is required" }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Role" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="DIRECTOR">DIRECTOR</SelectItem>
                    <SelectItem value="CHAIRMAN">CHAIRMAN</SelectItem>
                    <SelectItem value="FOUNDER-TRUSTEE">
                      FOUNDER-TRUSTEE
                    </SelectItem>
                    <SelectItem value="TEACHER">TEACHER</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />

            {errors.teacher_role && (
              <p className="text-red-500 text-sm mt-1">
                {errors.teacher_role.message}
              </p>
            )}

            {/* IMAGE DROPZONE */}
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded p-6 text-center cursor-pointer
    ${isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300"}
    ${imageError ? "border-red-500 bg-red-50" : ""}
  `}
            >
              <input {...getInputProps()} />
              {isDragActive
                ? "Drop image here..."
                : imagePreview
                  ? "Image selected"
                  : "Drag & drop image or click"}
            </div>
            <p className="text-red-500 text-sm -mt-2">{imageError}</p>

            {imagePreview && (
              <Image
                src={imagePreview}
                alt="Preview"
                width={200}
                height={200}
                className="rounded max-h-32 object-cover"
              />
            )}

            <DialogFooter className="flex justify-end gap-2">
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
              {/* <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button> */}

              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsModalOpen(false);
                  setImagePreview(null);
                  reset();
                }}
              >
                Cancel
              </Button>
            </DialogFooter>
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
              {viewItem.subject && (
                <p className="text-sm text-gray-500">
                  Subject:{" "}
                  <span className="text-gray-800">{viewItem.subject}</span>
                </p>
              )}
              {viewItem.teacher_role && (
                <p className="text-sm text-gray-500">
                  Teacher Role:{" "}
                  <span className="text-gray-800">{viewItem.teacher_role}</span>
                </p>
              )}
              {viewItem.teachingClasses && (
                <p className="text-sm text-gray-500">
                  Teaching Classes:{" "}
                  <span className="text-gray-800">
                    {viewItem.teachingClasses}
                  </span>
                </p>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminTeacherPage;
