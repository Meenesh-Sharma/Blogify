"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* HERO */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-4xl font-bold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Learn how Blogify collects, uses, and protects your personal data.
          </p>
        </div>
      </section>

      {/* CARD GRID */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">

          {/* CARD 1 */}
          <Card>
            <CardHeader>
              <CardTitle>Information We Collect</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Name, email, and account details</li>
                <li>Profile information you choose to share</li>
                <li>Content you publish on the platform</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 2 */}
          <Card>
            <CardHeader>
              <CardTitle>How We Use Your Data</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Operate and improve Blogify services</li>
                <li>Provide customer support</li>
                <li>Communicate important updates</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 3 */}
          <Card>
            <CardHeader>
              <CardTitle>Cookies & Tracking</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Used to enhance user experience</li>
                <li>Help analyze usage and performance</li>
                <li>Can be managed via browser settings</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 4 */}
          <Card>
            <CardHeader>
              <CardTitle>Data Sharing</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>We never sell your personal data</li>
                <li>Shared only when legally required</li>
                <li>Used to protect platform security</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 5 */}
          <Card>
            <CardHeader>
              <CardTitle>Data Security</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Industry-standard security measures</li>
                <li>Protection against unauthorized access</li>
                <li>No system is 100% secure</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 6 */}
          <Card>
            <CardHeader>
              <CardTitle>Your Rights</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Access and update your information</li>
                <li>Request account or data deletion</li>
                <li>Contact support for assistance</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 7 */}
          <Card>
            <CardHeader>
              <CardTitle>Policy Updates</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Policy may be updated periodically</li>
                <li>Changes will be posted on this page</li>
                <li>Continued use implies acceptance</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 8 */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>


            <CardContent>
              <p className="text-muted-foreground">
                For privacy-related questions, please{" "}
                <Link
                  href="/contact"
                  className="font-medium text-primary hover:underline"
                >
                  contact us
                </Link>
                .
              </p>
            </CardContent>

          </Card>

        </div>
      </section>
    </main>
  );
}
