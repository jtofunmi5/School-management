import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { routeAccessMap } from "./lib/settings";

const isPublicRoute = createRouteMatcher(["/sign-in(.*)", "/sign-up(.*)"]);

const matchers = Object.keys(routeAccessMap).map((route) => ({
  matcher: createRouteMatcher([route]),
  allowedRoles: routeAccessMap[route],
}));

const VALID_ROLES = ["admin", "teacher", "student", "parent"];

export default clerkMiddleware(async (auth, req) => {
  const { userId, sessionClaims } = await auth();
  const role = sessionClaims?.metadata?.role;
  const hasValidRole = VALID_ROLES.includes(role);

  if (isPublicRoute(req)) {
    // If already signed in with a valid role, leave /sign-in straight to their dashboard
    if (userId && hasValidRole) {
      return NextResponse.redirect(new URL(`/${role}`, req.url));
    }
    return NextResponse.next();
  }

  // Redirect unauthenticated users to sign-in
  if (!userId) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  // Redirect dashboard root "/" straight to the user's role home (let page.js show a setup notice if role is missing)
  if (req.nextUrl.pathname === "/") {
    if (hasValidRole) {
      return NextResponse.redirect(new URL(`/${role}`, req.url));
    }
    return NextResponse.next();
  }

  // Enforce role-based access for mapped routes
  for (const { matcher, allowedRoles } of matchers) {
    if (matcher(req) && !allowedRoles.includes(role)) {
      const target = hasValidRole ? `/${role}` : "/";
      return NextResponse.redirect(new URL(target, req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
