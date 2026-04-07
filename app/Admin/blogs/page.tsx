"use client";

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
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  Controller,
  FieldError,
  SubmitHandler,
  useForm,
} from "react-hook-form";

import { TextEditor } from "@/components/sheared/TextEditor";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import { BlogData, PageResponse } from "@/types/blogs";
import { axiosMultipartInstance } from "@/utils/axiosinstance";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { Eye, Pencil, Save, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { z } from "zod";

/* ---------------- ZOD SCHEMA ---------------- */
const blogSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  publishDate: z
    .date()
    .refine(date => !!date, { message: "Project date is required" }),
  author: z.string().min(2, "Author is required"),
  content: z.string().min(10, "Content must be at least 10 characters"),
  imageUrl: z.any().optional(),
});

type BlogFormValues = z.infer<typeof blogSchema>;

/* ---------------- COMPONENT ---------------- */
const AdminBlogPage: React.FC = () => {
  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [editing, setEditing] = useState<BlogData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingForm, setLoadingForm] = useState(false);
  const [imageError, setImageError] = useState<string | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);

  // View modal state
  const [viewItem, setViewItem] = useState<BlogData | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);

  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [search, setSearch] = useState("");
  const [totalPages, setTotalPages] = useState(0);
  const [totalBlogsCount, setTotalBlogsCount] = useState(0);

  /* ---------------- FORM ---------------- */
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm<BlogFormValues>({
    resolver: zodResolver(blogSchema),
  });

  /* ---------------- FETCH BLOGS ---------------- */
  const fetchBlogs = () => {
    axiosMultipartInstance
      .get(`/api/blog?author=${search}&page=${page}&size=${size}`)
      .then(res => {
        const data: PageResponse = res.data;
        setBlogs(data.blogs || []);
        setTotalPages(data.totalPages || 0);
        setTotalBlogsCount(data.totalElements || 0);
      })
      .catch(err => {
        console.error(err);
        setBlogs([]);
        setTotalPages(0);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBlogs();
  }, [page, search]);

  /* ---------------- IMAGE DROP ---------------- */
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
      title: "",
      publishDate: undefined,
      author: "",
      content: "",
      imageUrl: undefined,
    });
    setEditing(null);
    setImagePreview(null);
    setImageError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (blog: BlogData) => {
    setEditing(blog);
    reset({
      title: blog.title,
      publishDate: blog.publishDate ? new Date(blog.publishDate) : undefined,
      author: blog.author,
      content: blog.description,
      imageUrl: undefined,
    });
    setImagePreview(blog.image);
    setImageError(null);
    setIsModalOpen(true);
  };

  const onSubmit: SubmitHandler<BlogFormValues> = data => {
    // Require image only in add mode
    if (!data.imageUrl && !editing) {
      setImageError("Image is required");
      return;
    }

    setLoadingForm(true);
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("publishDate", format(data.publishDate, "yyyy-MM-dd"));
    formData.append("author", data.author);
    formData.append("description", data.content);

    // Only append the file if it's a File (new upload)
    const onSubmit: SubmitHandler<BlogFormValues> = data => {
      // Require image only in add mode
      if (!data.imageUrl && !editing) {
        setImageError("Image is required");
        toast.error("Image is required");
        return;
      }

      setLoadingForm(true);
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("publishDate", format(data.publishDate, "yyyy-MM-dd"));
      formData.append("author", data.author);
      formData.append("description", data.content);

      // Append file with different field names based on mode
      if (data.imageUrl instanceof File) {
        if (editing) {
          formData.append("file", data.imageUrl, data.imageUrl.name);
        } else {
          formData.append("image", data.imageUrl, data.imageUrl.name);
        }
      }

      const request = editing
        ? axiosMultipartInstance.post(`/api/admin/blog/${editing.id}`, formData)
        : axiosMultipartInstance.post("/api/admin/blog/", formData);

      request
        .then(() => {
          toast.dismiss();
          toast.success(
            editing ? "Blog updated successfully" : "Blog created successfully",
          );
          fetchBlogs();
        })
        .catch(err => {
          console.error(err);
          const message = err.response?.data?.message || "Something went wrong";
          setImageError(message);
          toast.dismiss();
          toast.error(message);
        })
        .finally(() => {
          setIsModalOpen(false);
          setEditing(null);
          setImagePreview(null);
          setImageError(null);
          setLoadingForm(false);
        });
    };

    // Choose the correct endpoint
    const request = editing
      ? axiosMultipartInstance.post(`/api/admin/blog/${editing.id}`, formData)
      : axiosMultipartInstance.post("/api/admin/blog/", formData);

    request
      .then(() => fetchBlogs())
      .catch(err => {
        console.error(err);
        if (err.response?.data?.message)
          setImageError(err.response.data.message);
      })
      .finally(() => {
        setIsModalOpen(false);
        setEditing(null);
        setImagePreview(null);
        setImageError(null);
        setLoadingForm(false);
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
      .delete(`/api/admin/blog/${selectedDeleteId}`)
      .then(() => {
        fetchBlogs();
        toast.dismiss();
        toast.success("Blog deleted successfully!");
      })
      .catch(err => {
        console.log(err);
        toast.dismiss();
        toast.error("Failed to delete blogs!");
      })
      .finally(() => setDeleteDialogOpen(false));
  };

  return (
    <div className="px-2 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6 border-b pb-2 border-primary border-b-2">
        <h1 className="text-h3 text-primary font-bold">Manage Blogs</h1>
        <Button onClick={openAddModal}>Add Blog</Button>
      </div>

      {/* SEARCH */}
      <Input
        placeholder="Search by author"
        value={search}
        onChange={e => {
          setPage(0);
          setSearch(e.target.value);
        }}
        className="mb-4 max-w-sm"
      />

      <div className="overflow-x-scroll  border rounded-lg ">
        {/* TABLE */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>S.N</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Publish Date</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Content</TableHead>
              <TableHead className="text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <TableRow key={idx}>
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
                    <Skeleton className="h-4 w-32 bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-8 w-32 bg-gray-300" />
                  </TableCell>
                </TableRow>
              ))
            ) : blogs.length > 0 ? (
              blogs.map((blog, index) => (
                <TableRow
                  key={blog.id}
                  className={`${
                    index % 2 === 0 ? "bg-gray-200 " : "bg-white"
                  } text-[16px]`}
                >
                  <TableCell>{page * size + index + 1}</TableCell>
                  <TableCell>
                    <Image
                      src={blog.image || "/placeholder.png"}
                      alt={blog.title}
                      width={50}
                      height={50}
                      className="rounded max-h-10 bg-gray-100 object-contain"
                    />
                  </TableCell>
                  <TableCell>{blog.title}</TableCell>
                  <TableCell>
                    {format(new Date(blog.publishDate), "PPP")}
                  </TableCell>
                  <TableCell>{blog.author}</TableCell>
                  <TableCell className="max-w-[120px] truncate">
                    <p
                      className="text-gray-600 mb-4 flex-1 line-clamp-1 truncate lending"
                      dangerouslySetInnerHTML={{
                        __html: blog.description,
                      }}
                    />
                  </TableCell>

                  <TableCell className="text-center flex justify-center space-x-2">
                    {/* View */}
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline" // outline for border
                          className="p-2 hover:bg-blue-100 hover:text-blue-600"
                          onClick={() => {
                            setViewItem(blog);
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
                          onClick={() => openEditModal(blog)}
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
                          onClick={() => confirmDelete(blog.id)}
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
                  No blogs found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        {/* PAGINATION */}
        <div className="flex justify-between items-center px-2 pb-2">
          <div className="text-primary text-h4 font-semibold">
            <p>
              Total Blogs :- {""} <span>{totalBlogsCount}</span>
            </p>
          </div>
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
        </div>
      </div>

      {/* ADD / EDIT MODAL */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md overflow-y-auto max-h-[500px]">
          <DialogHeader>
            <DialogTitle className="text-primary">
              {editing ? "Edit Blog" : "Add Blog"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
            <Input {...register("title")} placeholder="Title" required />
            {errors.title && (
              <p className="text-red-500 text-sm -mt-4">
                {errors.title.message}
              </p>
            )}

            <Controller
              name="publishDate"
              control={control}
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-gray-500 font-normal"
                    >
                      {field.value
                        ? format(field.value, "PPP")
                        : "Pick a publish date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent>
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                    />
                  </PopoverContent>
                </Popover>
              )}
            />
            {errors.publishDate && (
              <p className="text-red-500">{errors?.publishDate.message}</p>
            )}

            <Input {...register("author")} placeholder="Author" required />
            {errors.author && (
              <p className="text-red-500 text-sm -mt-4">
                {errors.author.message}
              </p>
            )}

            <Controller
              control={control}
              name="content"
              render={({ field }) => (
                <TextEditor
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Enter cost..."
                />
              )}
            />
            {errors.content && (
              <p className="text-red-500 text-sm -mt-4">
                {errors.content.message}
              </p>
            )}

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
              <div className="w-full h-48 relative mt-2 rounded overflow-hidden">
                <Image
                  src={imagePreview}
                  alt="Preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <DialogFooter className="flex gap-2 pt-2">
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
              Are you sure you want to delete this blog? This action cannot be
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

      {/* view model */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-lg max-h-[80vh] overflow-y-auto scrollbar-thin">
          <DialogHeader>
            <DialogTitle>{viewItem?.title}</DialogTitle>
            {/* <DialogDescription>Full details of this entry</DialogDescription> */}
          </DialogHeader>
          {viewItem && (
            <div className="flex flex-col gap-4 mt-4">
              <div className="relative w-full h-64 rounded overflow-hidden">
                <Image
                  src={
                    typeof viewItem.image === "string"
                      ? viewItem.image
                      : "/placeholder.png"
                  }
                  alt={viewItem.title ?? "about image"}
                  fill
                  className="object-contain"
                />
              </div>
              {viewItem.title && (
                <p className="text-sm text-gray-500">Title: {viewItem.title}</p>
              )}
              {viewItem.publishDate && (
                <p className="text-sm text-gray-500">
                  Publish Date: {viewItem.publishDate}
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

export default AdminBlogPage;
