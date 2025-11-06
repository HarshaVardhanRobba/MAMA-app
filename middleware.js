import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const protectedRoutes = [
  "/onboarding",
  "/organisation",
  "/projects",
  "/tasks",
  "/issues",
];

export const middleware = clerkMiddleware((auth, req) => {
  const { userId, orgId } = auth();

  const isProtected = protectedRoutes.some((path) =>
    req.nextUrl.pathname.startsWith(path)
  );

  // ❌ If not logged in and accessing protected route
  if (!userId && isProtected) {
    const isOnOnboardingPage = req.nextUrl.pathname === "/onboarding";
    const alreadyRedirecting = req.nextUrl.searchParams.has("redirect_url");

    if (!isOnOnboardingPage && !alreadyRedirecting) {
      const signInUrl = new URL("/onboarding", req.url);
      signInUrl.searchParams.set("redirect_url", req.url);
      return NextResponse.redirect(signInUrl.toString());
    }
  }

  // 🔁 Avoid looping /onboarding redirects
  if (userId && !orgId) {
    const isAlreadyOnOnboarding = req.nextUrl.pathname === "/onboarding";
    const alreadyRedirecting = req.nextUrl.searchParams.has("redirect_url");

    if (!isAlreadyOnOnboarding && !alreadyRedirecting) {
      const onboardingUrl = new URL("/onboarding", req.url);
      onboardingUrl.searchParams.set("redirect_url", req.url);
      return NextResponse.redirect(onboardingUrl.toString());
    }

    // 🛑 Allow onboarding page if already there
    if (isAlreadyOnOnboarding) {
      return NextResponse.next();
    }
  }

  return NextResponse.next(); // ✅ Always allow through if none of the above matched
});

export const config = {
  matcher: [
    "/((?!_next|.*\\..*).*)", // all routes except static files
    "/(api|trpc)(.*)",        // API routes
  ],
};
