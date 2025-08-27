"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(`git clone ${siteConfig.socials.github}`);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className="w-full h-auto overflow-y-auto flex flex-col justify-center">
      <div className="grid grid-cols-2">
      <div className="mt-8">
        <h1 className="text-6xl font-semibold tracking-tight max-w-xl leading-12">
          A Delhi Baawe alternative that's <span className="text-blue-600 text-5xl">simple & privacy-first</span>
        </h1>
        <p className="text-lg text-neutral-950 font-medium max-w-md mt-4">Ditch complex, intrusive web analytics for Baawe - a better alternative with no dumbfuckery. Data retention, and complete, worry-free GDPR compliance - protect your time and your visitors' privacy.</p>
      </div>
      <div className="flex justify-center select-none">
        <Image src="/hero.png" draggable="false" width="400" height="300" alt="Hero" />
      </div>
      </div>
      <div className="my-10 flex items-center gap-2">
        <Button className="h-full" size="lg" variant="secondary" asChild>
          <Link href="/sign-in" className="flex items-center gap-2 group/nav">
            <span>Start free trial</span>
          </Link>
        </Button>
        <Button className="h-full" size="lg" variant="ghost" asChild>
          <Link href="/sign-in" className="flex items-center gap-2 group/nav">
            <span>View a Live Demo</span>
          </Link>
        </Button>      
      </div>
            <span className="text-sm text-gray-500 font-medium">ps: i don't really know what to add here, so i'm just adding this</span>
      <div>

      </div>
      <div className="my-20 grid grid-cols-2 px-6 py-12 bg-zinc-200/50 rounded-md">
      <div>
        <h3 className="text-3xl font-semibold tracking-tighter">Ready to simplify your analytics?</h3>
        <p className="text-md text-neutral-700 tracking-tight font-medium max-w-md mt-2">Start your free trial, import your GA data, and keep every future visit. Cookie-free and clutter-free.</p>
      </div>
      <div className="grid grid-cols-2 max-w-fit text-sm space-x-1">
        <span>Check out our full-featured, live demo to see how our software works.<br /> <br /> <Button variant="blue">Start free trial</Button></span>
        <span>Check out our full-featured, live demo to see how our software works.<br /> <br /> <Button variant="secondary">View demo</Button></span>
      </div>
      </div>
    </div>
  )
}
