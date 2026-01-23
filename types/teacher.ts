export interface TeacherData {
  id: number;
  name: string;
  subject: string;
  teacher_role: string,
  teachingClasses: string;
  image: string;
}

export interface PageResponse {
  data: TeacherData[];
  totalPages: number;
  totalElements: number;
}
