"use client";

import { Button } from "@/components/ui/button";
import { UserProfile } from "@/components/user-profile";
import { siteConfig } from "@/config/site.config";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";

export function Navigation() {
  const { data: session, isPending } = useSession();

  return (
    <nav className="w-full flex items-center justify-between py-18">
      <div className="text-xl font-semibold flex items-center h-full px-3">
        <Link href="/">
        Coldran<br />Baawe <span className="text-blue-600">/</span>
        </Link>
      </div>
      
      <div className="hidden font-semibold text-md md:flex items-center space-x-8">
        <Link href="/features" className="text-gray-600 hover:text-blue-600 transition-colors">
          Features
        </Link>
        <Link href="/pricing" className="text-gray-600 hover:text-blue-600 transition-colors">
          Pricing
        </Link>
        <Link href="/docs" className="text-gray-600 hover:text-blue-600 transition-colors">
          Docs
        </Link>
        <Link href="/blog" className="text-gray-600 hover:text-blue-600 transition-colors">
          Blog
        </Link>
        <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
          About
        </Link>
      </div>
      
      <div className="flex items-center gap-4">
      {!isPending && (session ? (
        <Button className="h-full" size="lg" variant="ghost" asChild>
          <Link href="/dashboard" className="flex items-center gap-2 group/nav">
            <span>Dashboard</span>
          </Link>
        </Button>
      ) : (
        <div className="flex items-center gap-1">
        <Button className="h-full" size="default" variant="secondary" asChild>
          <Link href="/sign-in" className="flex items-center gap-2 group/nav">
            <span>Free Trial</span>
          </Link>
        </Button>
        <Button className="h-full" size="default" variant="primary" asChild>
          <Link href="/sign-in" className="flex items-center gap-2 group/nav">
            <span>Sign In</span>
          </Link>
        </Button>
        </div>
      ))}
      <UserProfile className="border-dashed size-10 md:size-14" />
      </div>
    </nav>
  );
}