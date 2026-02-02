"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDropzone } from "react-dropzone";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "react-hot-toast";
import { axiosMultipartInstance } from "@/utils/axiosinstance";
import { AboutData, AddEditAboutusProps } from "@/types/about";
import { Save } from "lucide-react";
import { TextEditor } from "@/components/sheared/TextEditor";

// ---------------- Zod Schema ----------------
const aboutSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  imageUrl: z.any().optional(),
});

type AboutFormData = z.infer<typeof aboutSchema>;

const AddEditAboutus: React.FC<AddEditAboutusProps> = ({
  editing,
  onSuccess,
  onClose,
  setUpdate,
  setImagePreview,
  imagePreview,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    watch,
    formState: { errors },
    trigger,
  } = useForm<AboutFormData>({
    resolver: zodResolver(aboutSchema),
    defaultValues: editing || { title: "", description: "", imageUrl: "" },
  });

  const [loadingForm, setLoadingForm] = useState(false);

  // ---------------- Title Handling ----------------
  // store select value separately
  const [selectValue, setSelectValue] = useState(
    editing &&
      !["About Us", "Our Vision", "Our Mission"].includes(editing.title)
      ? "Other"
      : editing?.title || "About Us",
  );
  const [customTitle, setCustomTitle] = useState(
    editing && selectValue === "Other" ? editing.title : "",
  );

  const isOther = selectValue === "Other";

  useEffect(() => {
    if (isOther) {
      setValue("title", customTitle);
    } else {
      setValue("title", selectValue);
    }
  }, [selectValue, customTitle, setValue, isOther]);

  // ---------------- Dropzone ----------------
  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      setValue("imageUrl", file, { shouldValidate: true });
      setImagePreview(URL.createObjectURL(file));
      trigger("imageUrl");
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  // ---------------- Submit ----------------
  const onSubmit: SubmitHandler<AboutFormData> = async data => {
    if (!data.imageUrl && !imagePreview) {
      toast.dismiss();
      toast.error("Please select an image before submitting.");
      return;
    }

    setLoadingForm(true);

    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    if (data.imageUrl instanceof File) formData.append("image", data.imageUrl);

    try {
      let savedItem: AboutData;

      if (editing?.id) {
        const res = await axiosMultipartInstance.post(
          `/api/admin/about/${editing.id}`,
          formData,
        );
        savedItem = res.data ?? {
          id: editing.id,
          title: data.title,
          description: data.description,
          imageUrl: imagePreview || "",
        };
        toast.dismiss();
        toast.success("About Us updated successfully!");
      } else {
        const res = await axiosMultipartInstance.post(
          "/api/admin/about/",
          formData,
        );
        savedItem = res.data ?? {
          id: Date.now(),
          title: data.title,
          description: data.description,
          imageUrl: imagePreview || "",
        };
        toast.dismiss();
        toast.success("About Us added successfully!");
      }

      onSuccess(savedItem);
      reset({ title: "", description: "", imageUrl: "" });
      setImagePreview(null);
      setUpdate(prev => !prev);
      onClose();
    } catch (err) {
      console.error("Failed to save About Us:", err);
      toast.dismiss();
      toast.error("Failed to save. Please try again.");
    } finally {
      setLoadingForm(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
      {/* Title Select using Shadcn */}
      <div className="w-full">
        <Select
          value={selectValue}
          onValueChange={val => setSelectValue(val)}
          disabled={loadingForm}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select Title" />
          </SelectTrigger>
          <SelectContent className="w-full">
            <SelectItem value="About Us">About Us</SelectItem>
            <SelectItem value="Our Vision">Our Vision</SelectItem>
            <SelectItem value="Our Mission">Our Mission</SelectItem>
            <SelectItem value="Other">Other</SelectItem>
          </SelectContent>
        </Select>

        {/* Custom title input for "Other" */}
        {isOther && (
          <Input
            placeholder="Enter custom title"
            value={customTitle}
            onChange={e => setCustomTitle(e.target.value)}
            disabled={loadingForm}
            className="mt-2"
          />
        )}

        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <Controller
          control={control}
          name="description"
          render={({ field }) => (
            <TextEditor
              value={field.value}
              onChange={field.onChange}
              placeholder="Enter description..."
            />
          )}
        />
        {errors.description && (
          <p className="text-red-500 text-sm mt-1">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Image Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded p-6 text-center cursor-pointer transition-colors duration-200
          ${isDragActive ? "border-blue-500 bg-blue-50" : ""}
          ${errors.imageUrl ? "border-red-500 bg-red-50" : !isDragActive ? "border-gray-300" : ""}
        `}
      >
        <input disabled={loadingForm} {...getInputProps()} />
        {isDragActive
          ? "Drop the image here..."
          : imagePreview
            ? "Image selected (or keep existing)"
            : "Drag & drop an image here or click to select"}
      </div>
      {errors.imageUrl && (
        <p className="text-red-500 text-sm mt-1">
          {errors.imageUrl.message?.toString()}
        </p>
      )}

      {/* Image Preview */}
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

      {/* Submit Button */}
      <div className="flex gap-4 mt-4">
        <Button
          type="submit"
          className="bg-primary hover:bg-primary/90 flex items-center gap-1 justify-center"
          disabled={loadingForm}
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
      </div>
    </form>
  );
};

export default AddEditAboutus;
