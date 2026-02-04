"use client";

import handleLogout from "@/utils/handleLogout";
import {
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  Image,
  Info,
  LayoutDashboard,
  LogOut,
  Phone,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "./SidebarContext";

const menuItems = [
  {
    name: "Dashboard",
    href: "/Admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "About Us",
    href: "/Admin/about-us",
    icon: Info,
  },
  {
    name: "Notice",
    href: "/Admin/notice",
    icon: Bell,
  },
  {
    name: "Banner",
    href: "/Admin/banner",
    icon: Image,
  },
  {
    name: "Teacher",
    href: "/Admin/teachers",
    icon: Users,
  },
  {
    name: "Alumni(Past Students)",
    href: "/Admin/alumni",
    icon: GraduationCap,
  },
  {
    name: "Blogs",
    href: "/Admin/blogs",
    icon: FileText,
  },
  {
    name: "Events&Projects",
    href: "/Admin/events",
    icon: CalendarDays,
  },
  {
    name: "Contact Us",
    href: "/Admin/contact",
    icon: Phone,
  },
  {
    name: "Update Password",
    href: "/Admin/update-password",
    icon: Phone,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed, toggle } = useSidebar();

  return (
    <aside
      className={`fixed min-h-screen bg-slate-900 text-white transition-all duration-300 z-50
        ${collapsed ? "w-20" : "w-64"}`}
    >
      {/* Top */}
      <div className="flex items-center justify-between p-5 border-b border-slate-700">
        {!collapsed && <span className="text-xl font-bold">Admin Panel</span>}
        <button
          onClick={toggle}
          className="text-slate-400 hover:text-white cursor-pointer"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>

      {/* Menu */}
      <nav className="p-4 space-y-2">
        {menuItems.map(item => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              title={collapsed ? item.name : undefined}
              className={`flex items-center gap-3 px-4 py-1.5 rounded-lg transition
                ${
                  isActive
                    ? "bg-orange-500 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }
                ${collapsed ? "justify-center" : ""}
              `}
            >
              <item.icon size={20} />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="absolute bottom-5 w-full px-4">
        <button
          onClick={() => handleLogout()}
          className={`cursor-pointer flex items-center gap-3 w-full px-4 py-2 text-slate-300 bg-secondary text-center hover:bg-red-600 hover:text-white rounded-lg transition
            ${collapsed ? "justify-center" : ""}
          `}
        >
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
