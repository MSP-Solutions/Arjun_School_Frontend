"use client";

import Sidebar from "@/components/admin/Sidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import { SidebarProvider, useSidebar } from "@/components/admin/SidebarContext";
import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { collapsed } = useSidebar();
  const pathname = usePathname();

  return (
    <div className="flex">
      <Toaster />
      <div className={pathname === "/Admin/login" ? "hidden" : ""}>
        <Sidebar />
      </div>

      {/* Page content shifts with sidebar */}
      <div
        className={`transition-all duration-300 w-full
          ${pathname === "/Admin/login" ? "" : collapsed ? "ml-20" : "ml-64"} `}
      >
        <div className={pathname === "/Admin/login" ? "hidden" : ""}>
          <AdminHeader />
        </div>
        <main className="p-6 bg-slate-100 min-h-screen">{children}</main>
      </div>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <LayoutContent>{children}</LayoutContent>
    </SidebarProvider>
  );
}
