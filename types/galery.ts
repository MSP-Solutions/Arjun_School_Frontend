// ---------------- TYPES ----------------
export interface GalleryImage {
  id: number;
  title: string | null;
  url: string;
  createdAt: string;
  updatedAt: string;
}


// ---------------- TYPES ----------------
interface Galleries {
  image: string;
  title: string | null;
}

export interface GalleryImage {
  id: number;
  title: string | null;
  url: string;
  createdAt: string;
  updatedAt: string;
  galleries: Galleries[];
}

export interface GalleryResponse {
  galleries: GalleryImage[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
}

export interface GalleryFormValues {
  title: string;
  images: File[];
}

export interface PreviewImage {
  file?: File; // For new uploaded file
  url: string; // For preview display
  existing?: boolean; // True if it's already on server
}