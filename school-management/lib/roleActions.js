"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";

const SELF_ASSIGNABLE_ROLES = ["student", "teacher", "parent"];
const VALID_ROLES = ["admin", ...SELF_ASSIGNABLE_ROLES];

export async function assignSelfRole(selectedRole) {
  try {
    const { userId, sessionClaims } = await auth();
    if (!userId) {
      return { success: false, message: "Please sign in first." };
    }

    const existingRole = sessionClaims?.metadata?.role;
    if (VALID_ROLES.includes(existingRole)) {
      return { success: true, role: existingRole };
    }

    if (!SELF_ASSIGNABLE_ROLES.includes(selectedRole)) {
      return {
        success: false,
        message: "Please choose Student, Teacher, or Parent.",
      };
    }

    const client = await clerkClient();
    await client.users.updateUserMetadata(userId, {
      publicMetadata: { role: selectedRole },
    });

    return { success: true, role: selectedRole };
  } catch (error) {
    console.error("assignSelfRole error:", error);
    return {
      success: false,
      message: "Could not save your role. Please try again.",
    };
  }
}
