import { auth, currentUser } from "@clerk/nextjs/server";
import Link from "next/link";

export default async function SettingsPage() {
  const [{ sessionClaims }, user] = await Promise.all([auth(), currentUser()]);
  const role = sessionClaims?.metadata?.role || "unassigned";
  const email = user?.emailAddresses?.[0]?.emailAddress || "—";
  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    user?.username ||
    "User";

  return (
    <div className="flex-1 p-4 md:p-6 max-w-3xl">
      <h1 className="text-xl font-semibold mb-1">Settings</h1>
      <p className="text-sm text-gray-500 mb-6">
        Account overview and quick preferences for your workspace.
      </p>

      <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col gap-4 mb-6">
        <h2 className="text-base font-semibold">Account Details</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-gray-400">Name</p>
            <p className="font-medium text-gray-800">{fullName}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Email</p>
            <p className="font-medium text-gray-800">{email}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Assigned Role</p>
            <span className="inline-flex mt-0.5 items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize bg-sky-100 text-sky-800">
              {role}
            </span>
          </div>
        </div>
        <div className="pt-2">
          <Link
            href="/profile"
            className="inline-flex items-center rounded-md bg-amber-300 hover:bg-amber-400 px-4 py-2 text-sm font-medium text-gray-900 transition-colors"
          >
            Manage Profile &amp; Security
          </Link>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col gap-3">
        <h2 className="text-base font-semibold">Quick Links</h2>
        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/list/announcements"
            className="px-3 py-1.5 rounded-md border border-gray-200 hover:bg-gray-50"
          >
            Announcements
          </Link>
          <Link
            href="/list/events"
            className="px-3 py-1.5 rounded-md border border-gray-200 hover:bg-gray-50"
          >
            Events
          </Link>
          <Link
            href="/list/messages"
            className="px-3 py-1.5 rounded-md border border-gray-200 hover:bg-gray-50"
          >
            Messages
          </Link>
        </div>
      </div>
    </div>
  );
}
