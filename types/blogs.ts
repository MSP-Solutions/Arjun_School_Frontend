/* ---------------- TYPES ---------------- */
export interface BlogData {
  id: number;
  title: string;
  publishDate: string;
  author: string;
  description: string;
  image: string;
}

export interface PageResponse {
  blogs: BlogData[];
  totalPages: number;
  totalElements: number;
}
