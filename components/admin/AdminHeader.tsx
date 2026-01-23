"use client";

import Image from "next/image";
import { User } from "lucide-react";

export default function AdminHeader() {
  // Later you can replace this with real user data
  const user = {
    name: "Mahendra Thapa",
    role: "Administrator",
    image: "/PlaceholderPerson.png", // put image in /public/images/
  };

  return (
    <header className="h-16 bg-white border-b shadow-sm flex items-center justify-between px-6">
      {/* Left title */}
      <h1 className="text-lg font-semibold text-gray-800">
        Admin Dashboard
      </h1>

      {/* Right profile */}
      <div className="flex items-center gap-3 cursor-pointer">
        {/* Avatar */}
        <div className="relative w-9 h-9 rounded-full overflow-hidden bg-slate-200 text-center text-[24px] font-semibold">
          {user.image ? (
            <Image
              src={user.image}
              alt={user.name.slice(0,1)}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <User className="w-5 h-5 text-slate-600" />
            </div>
          )}
        </div>

        {/* Name & role */}
        <div className="text-sm leading-tight text-left">
          <p className="font-medium text-gray-800">{user.name}</p>
          <p className="text-xs text-gray-500">{user.role}</p>
        </div>
      </div>
    </header>
  );
}
