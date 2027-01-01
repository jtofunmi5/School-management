"use client";

import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@clerk/nextjs";
import { IoHomeSharp } from "react-icons/io5";
import { FaChalkboardTeacher, FaPoll, FaUserCheck } from "react-icons/fa";
import { PiStudentBold } from "react-icons/pi";
import { RiParentFill } from "react-icons/ri";
import {
  MdMessage,
  MdOutlineAssignmentInd,
  MdOutlineSubject,
} from "react-icons/md";
import { SiGoogleclassroom } from "react-icons/si";
import {
  BookOpen,
  Calendar1,
  CircleUser,
  FileSearchCorner,
  LogOut,
  Settings,
} from "lucide-react";
import { TfiAnnouncement } from "react-icons/tfi";

const menuItems = [
  {
    title: "MENU",
    items: [
      {
        icon: <IoHomeSharp className="text-lg shrink-0" />,
        label: "Home",
        href: "/",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <FaChalkboardTeacher className="text-lg shrink-0" />,
        label: "Teachers",
        href: "/list/teachers",
        visible: ["admin", "teacher"],
      },
      {
        icon: <PiStudentBold className="text-lg shrink-0" />,
        label: "Students",
        href: "/list/students",
        visible: ["admin", "teacher"],
      },
      {
        icon: <RiParentFill className="text-lg shrink-0" />,
        label: "Parents",
        href: "/list/parent",
        visible: ["admin", "teacher"],
      },
      {
        icon: <MdOutlineSubject className="text-lg shrink-0" />,
        label: "Subjects",
        href: "/list/subjects",
        visible: ["admin"],
      },
      {
        icon: <SiGoogleclassroom className="text-lg shrink-0" />,
        label: "Classes",
        href: "/list/classes",
        visible: ["admin", "teacher"],
      },
      {
        icon: <BookOpen className="w-[18px] h-[18px] shrink-0" />,
        label: "Lessons",
        href: "/list/lessons",
        visible: ["admin", "teacher"],
      },
      {
        icon: <FileSearchCorner className="w-[18px] h-[18px] shrink-0" />,
        label: "Exams",
        href: "/list/exams",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <MdOutlineAssignmentInd className="text-lg shrink-0" />,
        label: "Assignments",
        href: "/list/assignments",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <FaPoll className="text-lg shrink-0" />,
        label: "Results",
        href: "/list/results",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <FaUserCheck className="text-lg shrink-0" />,
        label: "Attendance",
        href: "/list/attendance",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <Calendar1 className="w-[18px] h-[18px] shrink-0" />,
        label: "Events",
        href: "/list/events",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <MdMessage className="text-lg shrink-0" />,
        label: "Messages",
        href: "/list/messages",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <TfiAnnouncement className="text-base shrink-0" />,
        label: "Announcements",
        href: "/list/announcements",
        visible: ["admin", "teacher", "student", "parent"],
      },
    ],
  },
  {
    title: "OTHER",
    items: [
      {
        icon: <CircleUser className="w-[18px] h-[18px] shrink-0" />,
        label: "Profile",
        href: "/profile",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <Settings className="w-[18px] h-[18px] shrink-0" />,
        label: "Settings",
        href: "/setting",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <LogOut className="w-[18px] h-[18px] shrink-0" />,
        label: "Logout",
        action: "signOut",
        visible: ["admin", "teacher", "student", "parent"],
      },
    ],
  },
];

const Menu = ({ role, onNavigate }) => {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") {
      return (
        pathname === "/" ||
        pathname === "/admin" ||
        pathname === "/teacher" ||
        pathname === "/student" ||
        pathname === "/parent"
      );
    }
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <nav className="mt-4 text-sm" aria-label="Main navigation">
      {menuItems.map((section) => (
        <div className="flex flex-col gap-1.5 mt-4" key={section.title}>
          <span className="text-xs text-gray-500 font-semibold tracking-wide px-2.5 mb-0.5">
            {section.title}
          </span>

          {section.items.map((item) => {
            if (!role || !item.visible.includes(role)) {
              return null;
            }

            if (item.action === "signOut") {
              return (
                <SignOutButton key={item.label} redirectUrl="/sign-in">
                  <button
                    type="button"
                    onClick={() => onNavigate?.()}
                    className="flex items-center justify-start gap-3 text-gray-700 py-2.5 px-2.5 rounded-lg hover:bg-white/60 active:bg-white/80 cursor-pointer w-full text-left font-medium transition-colors"
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                </SignOutButton>
              );
            }

            const active = isActive(item.href);

            return (
              <Link
                href={item.href}
                key={item.label}
                title={item.label}
                onClick={() => onNavigate?.()}
                className={`flex items-center justify-start gap-3 py-2.5 px-2.5 rounded-lg font-medium transition-colors ${
                  active
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-700 hover:bg-white/60 active:bg-white/80"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
};

export default Menu;
