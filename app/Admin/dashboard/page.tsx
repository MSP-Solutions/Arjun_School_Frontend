"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { axiosAuthInstance } from "@/utils/axiosinstance";
import { Activity, BookOpenText, Users, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import PieChartWithCustomizedLabel from "./AdminPieChart";
import { DashboardData } from "@/types/dashboard";

export default function DashboardPage() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(
    null,
  );
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    const fetchData = () => {
      axiosAuthInstance
        .get("/api/admin/dashboard")
        .then(res => {
          setLoading(false);
          setDashboardData(res.data);
        })
        .catch(err => {
          setLoading(false);
          console.log(err);
        })
        .finally(() => {
          setLoading(false);
        });
    };
    fetchData();
  }, []);
  console.log("this is total events", dashboardData?.summary?.totalEvents);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-h3 font-bold text-primary">Dashboard</h1>
        <p className="text-gray-600 mt-1">Here’s what’s happening today</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white shadow-md rounded-xl p-5 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <Users className="text-blue-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Teachers</p>
            <div className="text-xl font-semibold text-gray-800">
              {loading ? (
                <Skeleton className="h-6 w-10 rounded-md" />
              ) : (
                (dashboardData?.summary?.totalTeachers ?? 0)
              )}
            </div>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5 flex items-center space-x-4">
          <div className="p-3 bg-green-100 rounded-full">
            <BookOpenText className="text-green-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Blogs</p>
            <div className="text-xl font-semibold text-gray-800">
              {loading ? (
                <Skeleton className="h-6 w-10 rounded-md" />
              ) : (
                (dashboardData?.summary?.totalBlogs ?? 0)
              )}
            </div>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5 flex items-center space-x-4">
          <div className="p-3 bg-yellow-100 rounded-full">
            <UsersRound className="text-yellow-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Alumni</p>
            <div className="text-xl font-semibold text-gray-800">
              {loading ? (
                <Skeleton className="h-6 w-10 rounded-md" />
              ) : (
                (dashboardData?.summary?.totalAlumni ?? 0)
              )}
            </div>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-5 flex items-center space-x-4">
          <div className="p-3 bg-purple-100 rounded-full">
            <Activity className="text-purple-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Events </p>
            <div className="text-xl font-semibold text-gray-800">
              {loading ? (
                <Skeleton className="h-6 w-10 rounded-md" />
              ) : (
                (dashboardData?.summary?.totalEvents ?? 0)
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Charts / Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2 text-primary">
            Recent Activity
          </h2>
          <h3 className="text-lg font-medium text-gray-700 mb-2 underline">
            Recent Teachers
          </h3>
          <ul className="divide-y divide-gray-200 text-gray-600">
            {loading
              ? Array.from({ length: 5 }).map((_, index) => {
                  return (
                    <Skeleton
                      className="h-6 w-full mb-2 rounded-md bg-gray-200"
                      key={index}
                    />
                  );
                })
              : dashboardData?.recentTeachers?.map(teacher => (
                  <li key={teacher.id} className="py-1 text-sm">
                    {teacher.name} {teacher.subject && `- ${teacher.subject}`}{" "}
                    {teacher.teachingClasses && `(${teacher.teachingClasses})`}
                  </li>
                ))}
          </ul>
          <h3 className="text-lg font-medium text-gray-700 my-2 underline">
            Recent Blogs
          </h3>
          <ul className="divide-y divide-gray-200 text-gray-600">
            {loading
              ? Array.from({ length: 5 }).map((_, index) => {
                  return (
                    <Skeleton
                      className="h-6 w-full mb-2 rounded-md bg-gray-200"
                      key={index}
                    />
                  );
                })
              : dashboardData?.recentBlogs?.map(blog => (
                  <li key={blog.id} className="py-1 text-sm">
                    {blog.title} by {blog.author}
                  </li>
                ))}
          </ul>
        </div>

        {/* Chart Placeholder kkkkkkkk*/}
        <div className="bg-white shadow-md rounded-xl p-6 ">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-primary">
            Distribution of Teachers, Blogs, Alumni and Events
          </h2>
          <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
            {loading ? (
              <Skeleton className="w-full h-64 rounded-lg bg-gray-200" />
            ) : (
              <PieChartWithCustomizedLabel
                totalTeacherData={dashboardData?.summary?.totalTeachers}
                totalBlogsData={dashboardData?.summary?.totalBlogs}
                totalAlumniData={dashboardData?.summary?.totalAlumni}
                totalEventData={dashboardData?.summary?.totalEvents}
              />
            )}
          </div>
          <div className="mt-4 space-y-1">
            <h3 className="text-xl font-semibold text-gray-800 ">Summary</h3>
            <div className="grid grid-cols-2 ">
              <p>
                Total Teachers:{" "}
                <span className="bg-[#0088FE] w-4 h-4 rounded-full inline-block mr-2"></span>
              </p>
              <p>
                Total Alumni:{" "}
                <span className="bg-[#FFBB28] w-4 h-4 rounded-full inline-block mr-2"></span>
              </p>
              <p>
                Total Blogs:{" "}
                <span className="bg-[#00C49F] w-4 h-4 rounded-full inline-block mr-2"></span>
              </p>
              <p>
                Total Events:{" "}
                <span className="bg-[#7028ff] w-4 h-4 rounded-full inline-block mr-2"></span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
