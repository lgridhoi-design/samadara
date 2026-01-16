"use client";

import Link from "next/link";
import { Button } from "@/shadcn/ui/button";

export default function Navbar() {
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="container mx-auto px-6">
        <div className="flex h-20 items-center justify-between text-black">

          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-semibold tracking-wide text-yellow-400"
          >
            Samadara Space
          </Link>

          {/* Menu */}
          <nav className="hidden md:flex gap-10 text-sm">
            {["Home", "Events", "Menu", "Book a Table", "Contact"].map(
              (item) => (
                <Link key={item} href="#" className="hover:text-yellow-400 transition">
                  {item}
                </Link>
              )
            )}
          </nav>

          {/* Right Action */}
          <Button variant="outline" className="hidden md:inline-flex border-white text-white hover:bg-white hover:text-black">
            Reserve
          </Button>
        </div>
      </div>
    </header>
  );
}
