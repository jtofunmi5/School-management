"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@clerk/nextjs";
import { assignSelfRole } from "@/lib/roleActions";

const ROLE_OPTIONS = [
  {
    id: "student",
    title: "Student",
    description: "View your class schedule, assignments, exams, and results.",
    accent: "hover:border-sky-400 hover:bg-sky-50/60",
    badge: "bg-sky-100 text-sky-800",
  },
  {
    id: "teacher",
    title: "Teacher",
    description: "Manage exams, assignments, attendance, and lesson schedules.",
    accent: "hover:border-purple-400 hover:bg-purple-50/60",
    badge: "bg-purple-100 text-purple-800",
  },
  {
    id: "parent",
    title: "Parent",
    description: "Track school schedules, announcements, and upcoming events.",
    accent: "hover:border-emerald-400 hover:bg-emerald-50/60",
    badge: "bg-emerald-100 text-emerald-800",
  },
];

export default function RolePicker() {
  const router = useRouter();
  const { session } = useSession();
  const [loadingRole, setLoadingRole] = useState(null);
  const [error, setError] = useState("");

  const handleChoose = async (roleId) => {
    setError("");
    setLoadingRole(roleId);

    const result = await assignSelfRole(roleId);
    if (!result?.success) {
      setError(result?.message || "Something went wrong. Please try again.");
      setLoadingRole(null);
      return;
    }

    try {
      await session?.reload();
      await session?.getToken({ skipCache: true });
    } catch {
      // Fallback: full navigation picks up the updated token
    }

    router.push(`/${result.role}`);
    router.refresh();
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-semibold text-gray-900">
          Welcome! Choose your role
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Select how you&apos;ll use Jtofunmi Institution to get started right away.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {ROLE_OPTIONS.map((opt) => {
            const isLoading = loadingRole === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(loadingRole)}
                onClick={() => handleChoose(opt.id)}
                className={`flex flex-col gap-2 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${opt.accent}`}
              >
                <span
                  className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${opt.badge}`}
                >
                  {isLoading ? "Setting up..." : opt.title}
                </span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {opt.description}
                </p>
              </button>
            );
          })}
        </div>

        {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      </div>
    </div>
  );
}
