import { siteConfig } from "@/config/site.config";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-auto">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 ">
          {/* Brand Section */}
          <div className="p-6 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <h3 className="font-mono text-lg font-semibold">Coldran Baawe<span className="text-blue-600">/</span></h3>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="p-6 flex flex-col gap-3">
            <h4 className="font-semibold text-sm">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link 
                href="/dashboard" 
                className="text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                Dashboard
              </Link>
              <Link 
                href="/sign-in" 
                className="text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                Sign In
              </Link>
              <Link 
                href="/sign-up" 
                className="text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                Sign Up
              </Link>
            </div>
          </div>

          {/* Social & Legal */}
          <div className="p-6 flex flex-col gap-3">
            <h4 className="font-semibold text-sm">Connect</h4>
            <div className="flex flex-col gap-2">
              <a 
                href={siteConfig.socials.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit group"
              >
                <Github className="size-4" />
                <span>GitHub</span>
                <ExternalLink className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a 
                href={siteConfig.socials.x} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit group"
              >
                <span>𝕏</span>
                <span>Twitter</span>
                <ExternalLink className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a 
                href={siteConfig.creator.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit group"
              >
                <span>Creator</span>
                <ExternalLink className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}