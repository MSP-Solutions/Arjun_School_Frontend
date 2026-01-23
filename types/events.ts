/* ------------------- TYPES ------------------- */
export interface EventData {
  id: number;
  title: string;
  projectDate: string;
  address: string;
  description: string,
  files: string[];
}

export interface EventResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  events: EventData[];
}
