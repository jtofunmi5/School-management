import { SignOutButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const VALID_ROLES = ["admin", "teacher", "student", "parent"];

export default async function DashboardHomePage() {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;

  if (VALID_ROLES.includes(role)) {
    redirect(`/${role}`);
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-xl font-semibold">Role not assigned yet</h1>
      <p className="max-w-md text-sm text-gray-600">
        You are signed in, but your Clerk session token does not include a valid{" "}
        <code>metadata.role</code> yet. Double-check that your user&apos;s{" "}
        <strong>Public metadata</strong> has{" "}
        <code>{`{ "role": "admin" }`}</code>, your session token claim has{" "}
        <code>{`{ "metadata": "{{user.public_metadata}}" }`}</code> saved, and
        then sign out and back in.
      </p>
      <SignOutButton redirectUrl="/sign-in">
        <button
          type="button"
          className="cursor-pointer rounded-md bg-black px-4 py-2 text-sm text-white"
        >
          Sign out and try again
        </button>
      </SignOutButton>
    </div>
  );
}
