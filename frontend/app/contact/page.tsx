"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* HERO */}
      <section className="border-b bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
            Questions, feedback, or business inquiries — we’re here to help.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 lg:grid-cols-3">

          {/* ASIDE: CONTACT INFO */}
          <aside className="space-y-4">
            {[
              {
                icon: Mail,
                title: "Email",
                value: "support@blogify.com",
              },
              {
                icon: Phone,
                title: "Phone",
                value: "+91 98765 43210",
              },
              {
                icon: MapPin,
                title: "Location",
                value: "India · Remote First",
              },
            ].map(({ icon: Icon, title, value }) => (
              <Card key={title}>
                <CardContent className="flex items-center gap-3 p-4">
                  <Icon className="h-5 w-5 text-primary" />
                  <div>
                    <span className="block text-base font-medium">
                      {title}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {value}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </aside>

          {/* FORM */}
          <section className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <h2 className="mb-5 text-2xl font-semibold">
                  Send us a message
                </h2>

                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();

                    // TODO:
                    // Call backend API here
                    // POST /api/contact
                    // body: { name, email, subject, message }

                    console.log("Contact form submitted");
                  }}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label>Name</Label>
                      <Input placeholder="Your name" />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Email</Label>
                      <Input type="email" placeholder="you@example.com" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Subject</Label>
                    <Input placeholder="How can we help?" />
                  </div>

                  <div className="space-y-1.5">
                    <Label>Message</Label>
                    <Textarea
                      rows={4}
                      placeholder="Write your message here..."
                    />
                  </div>

                  <Button className="mt-2">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </section>

        </div>
      </section>
    </main>
  );
}
