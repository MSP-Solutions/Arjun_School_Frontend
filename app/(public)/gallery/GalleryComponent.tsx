"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { publicGalleryImages } from "@/lib/publicData";

const GalleryComponent = () => {
  const [selectedImage, setSelectedImage] =
    useState<(typeof publicGalleryImages)[number] | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-2">
      <h1 className="text-3xl font-bold text-primary mb-6">Gallery</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {publicGalleryImages.map(item => (
          <button
            key={item.id}
            type="button"
            className="bg-white rounded-xl shadow-md overflow-hidden text-left"
            onClick={() => setSelectedImage(item)}
          >
            <div className="relative h-48 w-full">
              <Image
                src={item.url}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
            <p className="p-2 text-sm font-medium">{item.title}</p>
          </button>
        ))}
      </div>

      <Dialog
        open={selectedImage !== null}
        onOpenChange={open => !open && setSelectedImage(null)}
      >
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{selectedImage?.title ?? "School image"}</DialogTitle>
          </DialogHeader>
          {selectedImage && (
            <div className="relative h-96 w-full">
              <Image
                src={selectedImage.url}
                alt={selectedImage.title}
                fill
                className="object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GalleryComponent;
