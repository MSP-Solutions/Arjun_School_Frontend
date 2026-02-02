"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDropzone } from "react-dropzone";
import { format } from "date-fns";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Skeleton } from "@/components/ui/skeleton";
import toast from "react-hot-toast";
import { axiosInstance, axiosMultipartInstance } from "@/utils/axiosinstance";
import { EventData, EventResponse } from "@/types/events";
import { TextEditor } from "@/components/sheared/TextEditor";
import { Eye, Pencil, Save, Search, Trash2 } from "lucide-react";

/* ------------------- ZOD SCHEMA ------------------- */
const eventSchema = z.object({
  title: z.string().min(3, "Title is required"),
  projectDate: z
    .date()
    .refine(date => !!date, { message: "Project date is required" }),
  address: z.string().min(3, "Address is required"),
  description: z.string().min(3, "Description is required"),
  files: z.array(z.instanceof(File)).optional(),
});

type EventFormValues = z.infer<typeof eventSchema>;

const AdminEventsPage = () => {
  const [events, setEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<EventData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filePreview, setFilePreview] = useState<string[]>([]);
  const [imageError, setImageError] = useState<string | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);

  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [currentImages, setCurrentImages] = useState<string[]>([]);

  // View modal state
  const [viewItem, setViewItem] = useState<EventData | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [totalEventsCount, setTotalEventsCount] = useState(0);

  const [loadingForm, setLoadingForm] = useState(false);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);

  /* ---------------- FORM ---------------- */
  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
  });

  /* ---------------- FETCH ---------------- */
  const fetchEvents = () => {
    axiosInstance
      .get<EventResponse>(
        `/api/events?page=${page}&size=${size}&search=${search}`,
      )
      .then(res => {
        setEvents(res.data.events ?? []);
        setTotalPages(res.data.totalPages ?? 0);
        setTotalEventsCount(res?.data?.totalElements ?? 0);
      })
      .catch(() => {
        toast.error("Failed to fetch events");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEvents();
  }, [page, search]);

  /* ---------------- DROPZONE ---------------- */
  const onDrop = (acceptedFiles: File[]) => {
    if (!acceptedFiles || acceptedFiles.length === 0) {
      setImageError("At least one image is required");
      return;
    }

    setImageError(null); // ✅ clear error
    setValue("files", acceptedFiles, { shouldValidate: true });
    setFilePreview(acceptedFiles.map(file => URL.createObjectURL(file)));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [], "application/pdf": [] },
    multiple: true,
  });

  /* ---------------- MODAL ---------------- */
  const openAddModal = () => {
    reset({
      title: "",
      address: "",
      description: "",
      projectDate: undefined,
      files: [],
    });
    setEditing(null);
    setFilePreview([]);
    setImageError(null); // reset
    setIsModalOpen(true);
  };

  const openEditModal = (item: EventData) => {
    reset({
      title: item.title,
      description: item.description,
      address: item.address,
      projectDate: new Date(item.projectDate),
      files: [],
    });
    setEditing(item);
    setFilePreview(item.files); // existing images
    setImageError(null); // ✅ no error in edit
    setIsModalOpen(true);
  };

  const openImageModal = (images: string[]) => {
    setCurrentImages(images);
    setImageModalOpen(true);
  };

  /* ---------------- SUBMIT ---------------- */
  const onSubmit = (data: EventFormValues) => {
    //  ADD MODE: image required
    if (!editing && (!data.files || data.files.length === 0)) {
      setImageError("At least one image is required");
      return;
    }

    //  EDIT MODE:
    // if no new files AND old images exist → OK
    if (editing && data.files?.length === 0 && filePreview.length === 0) {
      setImageError("At least one image is required");
      return;
    }

    setImageError(null);
    setLoadingForm(true);

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("projectDate", format(data.projectDate, "yyyy-MM-dd"));
    formData.append("address", data.address);

    data.files?.forEach(file => formData.append("files", file));

    const request = editing
      ? axiosMultipartInstance.post(`/api/admin/events/${editing.id}`, formData)
      : axiosMultipartInstance.post("/api/admin/events/", formData);

    request
      .then(() => {
        toast.success("Event saved successfully");
        fetchEvents();
      })
      .catch(() => toast.error("Failed to save event"))
      .finally(() => {
        setIsModalOpen(false);
        setLoadingForm(false);
        setEditing(null);
        setFilePreview([]);
        setImageError(null);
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
      .delete(`/api/admin/events/${selectedDeleteId}`)
      .then(() => {
        fetchEvents();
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

  /* ---------------- UI ---------------- */
  return (
    <div className="max-w-7xl mx-auto px-2 py-4">
      <div className="flex justify-between mb-4">
        <h1 className="text-h3 font-bold text-primary">
          Manage Events & Projects
        </h1>
        <Button onClick={openAddModal}>Add Event</Button>
      </div>

      {/* SEARCH */}
      <div className="relative mb-4 max-w-sm">
        <Input
          placeholder="Search by title"
          value={search}
          onChange={e => {
            setPage(0);
            setSearch(e.target.value);
          }}
          className="pr-10" // space for icon
        />

        <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
      </div>

      {/* TABLE */}
      <div className="border rounded-lg overflow-x-auto scrollbar-thin">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>S.N</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Images</TableHead>
              <TableHead className="text-right">Actions</TableHead>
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
                    <Skeleton className="h-4 w-24 bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-20 bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-32 bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-4 w-32 bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-10 w-10 rounded bg-gray-300" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-8 w-32 bg-gray-300" />
                  </TableCell>
                </TableRow>
              ))
            ) : events.length ? (
              events.map((e, i) => (
                <TableRow
                  key={e.id}
                  className={`${
                    i % 2 === 0 ? "bg-gray-200 " : "bg-white"
                  } text-[16px]`}
                >
                  <TableCell>{i + 1 + page * size}</TableCell>
                  <TableCell className="">{e.title}</TableCell>
                  <TableCell className="max-w-[100px] truncate line-clamp-1">
                    <p
                      className=" mb-4 flex-1  truncate"
                      dangerouslySetInnerHTML={{
                        __html: e.description,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    {format(new Date(e.projectDate), "PPP")}
                  </TableCell>
                  <TableCell className="line-clamp-1 max-w-[120px] truncate">
                    {e.address}
                  </TableCell>
                  <TableCell>
                    {e.files.length > 0 && (
                      <div className="flex items-center gap-2">
                        <Image
                          src={e.files[0] ?? "/placeholder.png"}
                          alt="event image"
                          width={50}
                          height={50}
                          className="rounded object-contain border max-h-10"
                        />
                        {/* <Button
                          size="sm"
                          type="button"
                          onClick={() => openImageModal(e.files)}
                        >
                          View All
                        </Button> */}
                      </div>
                    )}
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
                            setViewItem(e);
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
                          onClick={() => openEditModal(e)}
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
                          onClick={() => confirmDelete(e.id)}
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
                  No events found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between gap-2 mt-4 px-2">
        <div className="text-primary text-h4 font-semibold">
          <p>
            Total Events :- {""} <span>{totalEventsCount}</span>
          </p>
        </div>
        <div className="flex justify-end gap-2 ">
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

      {/* ---------------- ADD / EDIT MODAL ---------------- */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-xl max-h-[500px] overflow-y-scroll scrollbar-thin">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Event" : "Add Event"}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("title")} placeholder="Title" />
            {errors.title && (
              <p className="text-red-500">{errors.title.message}</p>
            )}

            <Controller
              control={control}
              name="description"
              rules={{ required: "Description is required" }}
              render={({ field }) => (
                <TextEditor
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Enter Description..."
                />
              )}
            />
            {errors?.description && (
              <p className="text-red-500 text-sm -mt-4">
                {errors?.description.message}
              </p>
            )}

            <Input {...register("address")} placeholder="Address" />
            {errors.address && (
              <p className="text-red-500">{errors.address.message}</p>
            )}

            {/* DATE PICKER */}
            <Controller
              name="projectDate"
              control={control}
              render={({ field }) => (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-gray-500 font-normal"
                    >
                      {field.value ? format(field.value, "PPP") : "Pick a date"}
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
            {errors.projectDate && (
              <p className="text-red-500">{errors.projectDate.message}</p>
            )}

            {/* FILE DROPZONE */}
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
            {errors.files && (
              <p className="text-red-500">{errors.files.message}</p>
            )}

            {/* PREVIEW */}
            <div className="flex flex-wrap gap-2 mt-2">
              {filePreview.map((file, idx) => (
                <div
                  key={idx}
                  className="w-24 h-24 relative border rounded overflow-hidden"
                >
                  <Image
                    src={file}
                    alt={`preview-${idx}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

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

              <Button
                variant="outline"
                onClick={() => {
                  setIsModalOpen(false);
                  reset();
                  setFilePreview([]);
                }}
              >
                Cancel
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ---------------- VIEW IMAGES MODAL ---------------- */}
      <Dialog open={imageModalOpen} onOpenChange={setImageModalOpen}>
        <DialogContent className="sm:max-w-3xl max-w-full">
          <DialogHeader>
            <DialogTitle>Event Images</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-2">
            {currentImages.map((img, idx) => (
              <div
                key={idx}
                className="w-full h-40 relative border rounded overflow-hidden"
              >
                <Image
                  src={img}
                  alt={`event-image-${idx}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <DialogFooter className="mt-4">
            <Button onClick={() => setImageModalOpen(false)}>Close</Button>
          </DialogFooter>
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
            <DialogDescription>Full details of this entry</DialogDescription>
          </DialogHeader>
          {viewItem && (
            <div className="flex flex-col gap-2 mt-4">
              <div className="grid grid-cols-2">
                {viewItem.files?.map((img, idx) => (
                  <div
                    key={idx}
                    className="w-full h-40 relative border rounded overflow-hidden"
                  >
                    <Image
                      src={img || "/placeholder.png"}
                      alt={`event-image-${idx}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              {viewItem.title && (
                <p className="text-sm text-gray-500">
                  Title: <span className="text-gray-800">{viewItem.title}</span>
                </p>
              )}
              {viewItem.projectDate && (
                <p className="text-sm text-gray-500">
                  Date:{" "}
                  <span className="text-gray-800">{viewItem.projectDate}</span>
                </p>
              )}
              {viewItem.address && (
                <p className="text-sm text-gray-500">
                  Address:{" "}
                  <span className="text-gray-800">{viewItem.address}</span>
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

export default AdminEventsPage;
