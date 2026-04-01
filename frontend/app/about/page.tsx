"use client";

import { PenLine, Users, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* HERO */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            About Blogify
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
            A modern publishing platform built for writers, creators,
            and professionals.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 lg:grid-cols-2">

          <article>
            <h2 className="mb-4 text-2xl font-semibold">
              Our Mission
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              Blogify was created to give writers a clean, distraction-free
              platform to share ideas, tell stories, and build their
              personal brand.  
              <br /><br />
              We believe great content deserves a great reading experience —
              fast, simple, and beautifully designed.
            </p>
          </article>

          <aside className="space-y-4">
            {[
              {
                icon: PenLine,
                title: "Write Freely",
                desc: "Focus on content without unnecessary complexity.",
              },
              {
                icon: Users,
                title: "Grow Audience",
                desc: "Reach readers who care about your ideas.",
              },
              {
                icon: Rocket,
                title: "Scale Easily",
                desc: "Built with modern tech for performance and growth.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title}>
                <CardContent className="flex gap-3 p-4">
                  <Icon className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h3 className="text-base font-medium">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </aside>

        </div>
      </section>

      {/* VALUES */}
      <section className="border-t bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="mb-6 text-2xl font-semibold">
            What We Value
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Clarity",
                desc: "Simple interfaces and readable content always win.",
              },
              {
                title: "Performance",
                desc: "Fast loading and optimized reading experience.",
              },
              {
                title: "Community",
                desc: "Writers and readers grow better together.",
              },
            ].map(({ title, desc }) => (
              <article key={title}>
                <h3 className="text-lg font-medium">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
