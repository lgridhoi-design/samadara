"use client"

import React from "react"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface AdminNavItemProps {
  href: string
  icon: React.ReactNode
  label: string
  active?: boolean
  color?: string
}

export default function AdminNavItem({
  href,
  icon,
  label,
  active = false,
  color = "text-zinc-500"
}: AdminNavItemProps) {
  return (
    <Link href={href}>
      <div
        className={`flex items-center justify-between group px-5 py-4 rounded-2xl cursor-pointer transition-all duration-500
        ${
          active
            ? "bg-[#EAB308] text-black shadow-[0_10px_30px_rgba(234,179,8,0.2)]"
            : `hover:bg-white/[0.03] ${color} hover:text-white`
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`${
              active
                ? "text-black"
                : "group-hover:text-[#EAB308] transition-colors"
            }`}
          >
            {icon}
          </div>

          <span className="text-[11px] font-black uppercase tracking-[0.2em] italic">
            {label}
          </span>
        </div>

        {active && <ChevronRight size={14} className="opacity-40" />}
      </div>
    </Link>
  )
}