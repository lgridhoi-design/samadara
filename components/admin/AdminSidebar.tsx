"use client"

import React from "react"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  CalendarDays,
  Camera,
  Menu as MenuIcon,
  LogOut,
  Users,
} from "lucide-react"
import AdminNavItem from "./AdminNavItem"

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-72 border-r border-white/5 bg-[#080808] p-8 hidden lg:flex flex-col sticky top-0 h-screen">
      
      {/* Logo */}
      <div className="mb-12 group cursor-pointer">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-full bg-[#EAB308] flex items-center justify-center">
            <span className="text-black font-black italic text-xs">S</span>
          </div>
          <h2 className="text-lg font-black tracking-tighter uppercase italic">
            Samadara
          </h2>
        </div>
        <p className="text-[9px] text-[#EAB308] uppercase tracking-[0.4em] font-bold">
          Aesthetic Management
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <AdminNavItem
          href="/admin"
          icon={<LayoutDashboard size={18} />}
          label="Overview"
          active={pathname === "/admin"}
        />

        <div className="mt-8 mb-4 px-4 text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold">
          Content
        </div>

        <AdminNavItem
          href="/admin/events"
          icon={<CalendarDays size={18} />}
          label="Manage Events"
          active={pathname.startsWith("/admin/events")}
        />

        <AdminNavItem
          href="/admin/menu"
          icon={<MenuIcon size={18} />}
          label="Manage Menu"
          active={pathname.startsWith("/admin/menu")}
        />

        <AdminNavItem
          href="/admin/news"
          icon={<Camera size={18} />}
          label="Manage News"
          active={pathname.startsWith("/admin/news")}
        />
        
     {/* table booking */}
      <AdminNavItem
        href="/admin/tables"
        icon={<MenuIcon size={18} />}
        label="Table Booking"
        active={pathname.startsWith("/admin/tables")}
      />

      <AdminNavItem
        href="/admin/members"
        icon={<Users size={18} />}
        label="Manage Members"
        active={pathname.startsWith("/admin/members")}
      />
      </nav>


      {/* Footer */}
      <div className="pt-8 border-t border-white/5 mt-auto">
        <AdminNavItem
          href="/"
          icon={<LogOut size={18} />}
          label="Back to Site"
          color="text-[#EAB308]"
        />


      </div>
    </aside>
  )
}