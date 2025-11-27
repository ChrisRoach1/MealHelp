"use client";

import Link from "next/link";
import { Authenticated, Unauthenticated } from "convex/react";
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { UtensilsCrossed } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo / App Name */}
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <UtensilsCrossed className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-foreground">Meal Help</span>
        </Link>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <Unauthenticated>
            <SignInButton mode="modal">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button size="sm">
                Get Started
              </Button>
            </SignUpButton>
          </Unauthenticated>

          <Authenticated>
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                Dashboard
              </Button>
            </Link>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-8 w-8",
                },
              }}
            />
          </Authenticated>
        </div>
      </nav>
    </header>
  );
}

