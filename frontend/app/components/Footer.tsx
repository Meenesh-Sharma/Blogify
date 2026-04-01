"use client";

import Link from "next/link";
import { Github,  Linkedin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const productLinks = [
  { label: "Articles", href: "/article" },
  { label: "Create Post", href: "/article/create" },

  { label: "Profile", href: "/profile" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="relative border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div className="space-y-3">
            <h2 className="text-xl font-semibold italic tracking-tight">
              Blogify
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              A modern blogging platform for professionals to publish,
              grow, and build their personal brand.
            </p>
          </div>

          {/* PRODUCT */}
          <div>
            <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Product
            </h3>
            <ul className="space-y-2 text-sm">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 transition hover:text-primary"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 transition hover:text-primary"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Connect
            </h3>
            <div className="flex gap-3">
              {/* GitHub */}
              <Link
                href="https://github.com/Meenesh-Sharma"
                target="_blank"
              >
                <Button variant="outline" size="icon">
                  <Github className="h-4 w-4" />
                </Button>
              </Link>

              {/* LinkedIn */}
              <Link
                href="https://www.linkedin.com/in/meenesh-sharma-4a8275269"
                target="_blank"
              >
                <Button variant="outline" size="icon">
                  <Linkedin className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* BOTTOM BAR */}
        <div className="flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Blogify. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
