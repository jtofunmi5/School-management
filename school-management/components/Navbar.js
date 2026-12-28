"use client";

import React, { useState } from "react";
import { UserButton, useUser } from "@clerk/nextjs";
import Searchbar from "./ui/searchbar";
import { FaRocketchat } from "react-icons/fa";
import { TfiAnnouncement } from "react-icons/tfi";

const Navbar = () => {
  const [navSearch, setNavSearch] = useState("");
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

  return (
    <div className="flex justify-between items-center px-6 py-3 border-b border-gray-200">
      {/* Left: Search Bar */}
      <div className="hidden md:block lg:block">
        <Searchbar
          value={navSearch}
          onChange={(e) => setNavSearch(e.target.value)}
          placeholder="search..."
        />
      </div>

      {/* Right: Icons and User Profile */}
      <div className="flex items-center gap-4 w-full justify-end">
        <div className="flex items-center gap-4 text-gray-600 text-lg">
          <FaRocketchat className="cursor-pointer hover:text-gray-800" />
          <div className="relative flex items-center cursor-pointer">
            <TfiAnnouncement className="cursor-pointer hover:text-gray-800" />
            <span className="absolute -top-3.5 -right-4 bg-red-950 text-white text-[10px] font-bold w-3 h-full flex items-center justify-center rounded-xl p-2">
              23
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
          <div className="flex flex-col text-right">
            <span className="text-sm font-semibold text-gray-800">
              {isLoaded ? displayName : "..."}
            </span>
            <span className="text-xs text-gray-500">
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
