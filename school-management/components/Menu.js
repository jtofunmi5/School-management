import Link from "next/link";
import React from "react";
import { auth } from "@clerk/nextjs/server";
import { SignOutButton } from "@clerk/nextjs";
import { IoHomeSharp } from "react-icons/io5";
import { FaChalkboardTeacher, FaPoll, FaUserCheck } from "react-icons/fa";
import { PiStudentBold } from "react-icons/pi";
import { RiParentFill } from "react-icons/ri";
import { MdMessage, MdOutlineAssignmentInd, MdOutlineSubject } from "react-icons/md";
import { SiGoogleclassroom } from "react-icons/si";
import { BookOpen, Calendar1, CircleUser, FileSearchCorner, LogOut, Settings } from "lucide-react";
import { TfiAnnouncement } from "react-icons/tfi";

const menuItems = [
  {
    title: "MENU",
    items: [
      {
        icon: <IoHomeSharp />,
        label: "Home",
        href: "/",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <FaChalkboardTeacher />,
        label: "Teachers",
        href: "/list/teachers",
        visible: ["admin", "teacher"],
      },
      {
        icon: <PiStudentBold />,
        label: "Students",
        href: "/list/students",
        visible: ["admin", "teacher"],
      },
      {
        icon: <RiParentFill />,
        label: "Parents",
        href: "/list/parent",
        visible: ["admin", "teacher"],
      },
      {
        icon: <MdOutlineSubject />,
        label: "Subjects",
        href: "/list/subjects",
        visible: ["admin"],
      },
      {
        icon: <SiGoogleclassroom />,
        label: "Classes",
        href: "/list/classes",
        visible: ["admin", "teacher"],
      },
      {
        icon: <BookOpen />,
        label: "Lessons",
        href: "/list/lessons",
        visible: ["admin", "teacher"],
      },
      {
        icon: <FileSearchCorner />,
        label: "Exams",
        href: "/list/exams",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <MdOutlineAssignmentInd />,
        label: "Assignments",
        href: "/list/assignments",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <FaPoll />,
        label: "Results",
        href: "/list/results",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <FaUserCheck />,
        label: "Attendance",
        href: "/list/attendance",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <Calendar1 />,
        label: "Events",
        href: "/list/events",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <MdMessage />,
        label: "Messages",
        href: "/list/messages",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <TfiAnnouncement />,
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
        icon: <CircleUser />,
        label: "Profile",
        href: "/profile",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <Settings />,
        label: "Settings",
        href: "/setting",
        visible: ["admin", "teacher", "student", "parent"],
      },
      {
        icon: <LogOut />,
        label: "Logout",
        action: "signOut",
        visible: ["admin", "teacher", "student", "parent"],
      },
    ],
  },
];

const Menu = async () => {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;

  return (
    <div className="mt-4 text-sm">
      {menuItems.map((section) => (
        <div className="flex flex-col gap-2 mt-4" key={section.title}>
          <span className="hidden lg:block text-gray-400 font-medium px-2">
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
                    className="flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-1.5 md:px-2 rounded-md hover:bg-lamaSkyLight cursor-pointer w-full"
                  >
                    <span>{item.icon}</span>
                    <span className="hidden m-0 lg:block">{item.label}</span>
                  </button>
                </SignOutButton>
              );
            }

            return (
              <Link
                href={item.href}
                key={item.label}
                className="flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-1.5 md:px-2 rounded-md hover:bg-lamaSkyLight"
              >
                <span>{item.icon}</span>
                <span className="hidden m-0 lg:block">{item.label}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default Menu;
