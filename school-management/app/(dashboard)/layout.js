import React from "react";
import { auth } from "@clerk/nextjs/server";
import DashboardShell from "@/components/DashboardShell";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

const layout = async ({ children }) => {
  const [{ sessionClaims }, announcementCount] = await Promise.all([
    auth(),
    prisma.announcement.count(),
  ]);
  const role = sessionClaims?.metadata?.role;

  return (
    <DashboardShell role={role} announcementCount={announcementCount}>
      {children}
    </DashboardShell>
  );
};

export default layout;
