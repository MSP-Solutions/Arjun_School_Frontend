export interface SummaryData {
  totalAlumni: number;
  totalBlogs: number;
  totalTeachers: number;
  totalEvents :number
}

export interface RecentBlogsData {
  id: number;
  image: string;
  title: string;
  description: string;
  author: string;
}
export interface RecentTeachersData {
  id: number;
  name: string;
  subject: string;
  profilePicture: string;
  teachingClasses: string;
}

export interface DashboardData {
  summary: SummaryData;
  recentBlogs: RecentBlogsData[];
  recentTeachers: RecentTeachersData[];
  recentAlumni: RecentAlumniData[];
}

export interface RecentAlumniData {
  id: number;
  name: string;
  batch: string;
  profilePicture: string;
}