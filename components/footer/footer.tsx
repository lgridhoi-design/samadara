"use client";

import Link from "next/link";
import {
  Instagram,
  Facebook,
  Music,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative bg-[#0a0a0a]">
      <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#0a0a0a] to-transparent z-10 pointer-events-none" />
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-semibold tracking-wide text-white">
              Samadara Space
            </h3>
            <p className="text-sm leading-relaxed text-white max-w-md">
              Where premium coffee meets live music. Experience unforgettable
              nights with artisan brews and intimate performances.
            </p>
            <div className="flex gap-4 pt-2">
              {[Instagram, Facebook, Music].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-white hover:border-yellow-400 hover:text-yellow-400 transition"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
              Other Links
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Reservation", href: "/reservation" },
                { label: "News", href: "/news" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm text-white hover:text-yellow-400 transition"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white">
              <li className="flex gap-2">
                <MapPin size={16} className="text-yellow-400 mt-0.5 shrink-0" />
                <span>Jl. Sudirman No. 123</span>
              </li>
              <li className="flex gap-2">
                <Phone size={16} className="text-yellow-400 shrink-0" />
                +62 21 1234 5678
              </li>
              <li className="flex gap-2">
                <Mail size={16} className="text-yellow-400 shrink-0" />
                hello@samadaraspace.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-white">
          <p>© 2025 Samadara Space. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="#" className="hover:text-yellow-400 transition">
              Terms & Conditions
            </Link>
            <Link href="#" className="hover:text-yellow-400 transition">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};  