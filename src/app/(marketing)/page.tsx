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
  };

  return (
    <div className="w-full h-auto overflow-y-auto flex flex-col justify-center">
      <div>
        <h1 className="text-2xl text-center font-medium">
          We count button and link clicks on your website
        </h1>
      </div>
    </div>
  );
}
