"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* HERO */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-4xl font-bold tracking-tight">
            Terms & Conditions
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Please review these terms carefully before using Blogify.
          </p>
        </div>
      </section>

      {/* CARD GRID */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 md:grid-cols-2">

          {/* CARD 1 */}
          <Card>
            <CardHeader>
              <CardTitle>Acceptance of Terms</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>By using Blogify, you agree to these terms</li>
                <li>Discontinue use if you do not accept them</li>
                <li>Terms apply to all registered and guest users</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 2 */}
          <Card>
            <CardHeader>
              <CardTitle>User Accounts</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>You are responsible for your account security</li>
                <li>Do not share login credentials</li>
                <li>Notify us of unauthorized access</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 3 */}
          <Card>
            <CardHeader>
              <CardTitle>Content Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>You own the content you publish</li>
                <li>Content must not violate laws or policies</li>
                <li>We may remove harmful or misleading content</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 4 */}
          <Card>
            <CardHeader>
              <CardTitle>Prohibited Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>No spam or automated scraping</li>
                <li>No abusive or harmful behavior</li>
                <li>No misuse of platform features</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 5 */}
          <Card>
            <CardHeader>
              <CardTitle>Account Termination</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Accounts may be suspended for violations</li>
                <li>Termination may occur without notice</li>
                <li>Data retention follows our Privacy Policy</li>
              </ul>
            </CardContent>
          </Card>

          {/* CARD 6 */}
          <Card>
            <CardHeader>
              <CardTitle>Liability Disclaimer</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
                <li>Service provided “as is”</li>
                <li>No guarantee of uptime or data accuracy</li>
                <li>We are not liable for indirect damages</li>
              </ul>
            </CardContent>
          </Card>

        </div>
      </section>
    </main>
  );
}
