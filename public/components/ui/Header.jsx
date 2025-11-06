"use client";

import {
  SignedIn,
  SignedOut,
  UserButton,
  useUser,
  OrganizationSwitcher,
} from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import React from "react";
import { PenBox } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const { user } = useUser();

  return (
    <header className="p-2 shadow-md">
      <nav className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/logo2.png"
            alt="Logo"
            width={128}
            height={64}
            className="cursor-pointer w-auto object-contain mx-4"
          />
        </Link>

        {/* Welcome message */}
        {user && (
          <div className="text-sm text-gray-600 dark:text-gray-300 px-2">
            Welcome, {user.firstName || "User"} 👋
          </div>
        )}

        {/* Right side buttons */}
        <div className="flex items-center gap-4">
          <Link href="/project/create">
            <Button
              variant="secondary"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white"
            >
              <PenBox className="size-4" />
              <span className="text-sm font-semibold">Create Project</span>
            </Button>
          </Link>

          <SignedOut>
            <Link href="/Signin">
              <Button className="bg-purple-600 hover:bg-blue-500 text-white">
                Login
              </Button>
            </Link>
          </SignedOut>

          <SignedIn>
            {/* ✅ Organization Switcher */}
            <OrganizationSwitcher
              hidePersonal
              afterSelectOrganizationUrl="/organization/:id" // ✅ Handles navigation
              createOrganizationUrl="/onboarding"
              createOrganizationMode="navigation"
              appearance={{
                elements: {
                  organizationSwitcherTrigger: "rounded-full w-8 h-8 border border-white",
                },
              }}
            />

            {/* ✅ User Avatar + dropdown */}
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
};

export default Header;
