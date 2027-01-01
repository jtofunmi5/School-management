"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { UserButton, useUser } from "@clerk/nextjs";
import Searchbar from "./ui/searchbar";
import { FaRocketchat } from "react-icons/fa";
import { TfiAnnouncement } from "react-icons/tfi";
import { Menu as MenuIcon } from "lucide-react";

const Navbar = ({ announcementCount = 0, onMenuClick }) => {
  const [navSearch, setNavSearch] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const { user, isLoaded } = useUser();

  const displayName =
    user?.fullName ||
    user?.username ||
    user?.primaryEmailAddress?.emailAddress ||
    "User";
  const rawRole = user?.publicMetadata?.role;
  const displayRole = rawRole
    ? rawRole.charAt(0).toUpperCase() + rawRole.slice(1)
    : "";

  const handleNavSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = navSearch.trim();
    if (!trimmed) return;
    const target = pathname?.startsWith("/list/")
      ? pathname
      : "/list/students";
    router.push(`${target}?search=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div className="flex justify-between items-center gap-3 px-3 md:px-6 py-3 border-b border-gray-200 bg-white">
      {/* Mobile / Tablet Hamburger Button */}
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-red-100 text-gray-800 hover:bg-red-200 cursor-pointer shrink-0 transition-colors"
      >
        <MenuIcon className="w-5 h-5" />
      </button>

      {/* Left: Search Bar */}
      <div
        className="hidden md:block lg:block flex-1 max-w-sm"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleNavSearchSubmit(e);
          }
        }}
      >
        <Searchbar
          value={navSearch}
          onChange={(e) => setNavSearch(e.target.value)}
          placeholder="Search students or current list..."
        />
      </div>

      {/* Right: Icons and User Profile */}
      <div className="flex items-center gap-3 md:gap-4 w-full justify-end">
        <div className="flex items-center gap-3 md:gap-4 text-gray-600 text-lg">
          <Link
            href="/list/messages"
            title="Messages"
            aria-label="Messages"
            className="hover:text-gray-800 transition-colors"
          >
            <FaRocketchat />
          </Link>
          <Link
            href="/list/announcements"
            title="Announcements"
            aria-label="Announcements"
            className="relative flex items-center hover:text-gray-800 transition-colors"
          >
            <TfiAnnouncement />
            {announcementCount > 0 && (
              <span className="absolute -top-2.5 -right-2.5 bg-red-950 text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full">
                {announcementCount > 99 ? "99+" : announcementCount}
              </span>
            )}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-3 pl-2 md:pl-3 border-l border-gray-200">
          <div className="flex flex-col text-right">
            <span className="text-xs md:text-sm font-semibold text-gray-800 leading-tight">
              {isLoaded ? displayName : "..."}
            </span>
            <span className="text-[11px] md:text-xs text-gray-500">
              {isLoaded ? displayRole : ""}
            </span>
          </div>
          <UserButton />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
