import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import RolePicker from "@/components/RolePicker";

const VALID_ROLES = ["admin", "teacher", "student", "parent"];

export default async function DashboardHomePage() {
  const { sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;

  if (VALID_ROLES.includes(role)) {
    redirect(`/${role}`);
  }

  return <RolePicker />;
}
