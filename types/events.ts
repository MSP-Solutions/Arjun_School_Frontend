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
  totalElements: number;
  totalPages: number;
  currentPage: number;
  events: EventData[];
}
