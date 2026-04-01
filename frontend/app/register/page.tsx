"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";

export default function RegisterPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    age: "",
    profession: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res =
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/users/register`,
          formData
        );


      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      //  OPEN SUCCESS POPUP
      setOpen(true);

      //  REDIRECT AFTER POPUP
      setTimeout(() => {
        router.push("/");
      }, 2000);

    } catch (error) {
      console.error("Register failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted px-4">
      <section className="w-full max-w-5xl">
        <Card className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* LEFT: REGISTER FORM */}
            <CardContent className="p-8">
              <header>
                <h1 className="mb-2 text-2xl font-semibold tracking-tight">
                  Create an account
                </h1>
                <p className="mb-6 text-sm text-muted-foreground">
                  Join us and start publishing your ideas
                </p>
              </header>

              <form onSubmit={handleRegister} className="space-y-4">
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </section>

                <section className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </section>

                <section className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </section>

                <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      name="age"
                      type="number"
                      value={formData.age}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="profession">Profession</Label>
                    <Input
                      id="profession"
                      name="profession"
                      value={formData.profession}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </section>

                <section className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </section>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Creating account..." : "Register"}
                </Button>
              </form>

              <footer className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="font-medium text-primary">
                  Login
                </Link>
              </footer>
            </CardContent>

            {/* RIGHT SIDE */}
            <aside className="hidden md:flex md:flex-col md:justify-center bg-primary text-primary-foreground px-10 py-14 rounded-2xl">

              <div className="max-w-md ">

                {/* Title */}
                <h2 className="text-3xl font-semibold italic tracking-wide mb-4">
                  Blogify
                </h2>

                {/* Description */}
                <p className="text-sm leading-relaxed opacity-90 mb-6">
                  A modern platform for professionals to share knowledge,
                  express ideas, and build their personal brand.
                </p>

                {/* Divider */}
                <div className="w-12 h-0.5 bg-white/40 mb-6"></div>

                {/* Extra Content */}
                <ul className="space-y-3 text-sm opacity-90">
                  <li>• Share your ideas with the world</li>
                  <li>• Build your personal brand</li>
                  <li>• Connect with like-minded people</li>
                </ul>

                {/* Bottom Line */}
                <p className="mt-8 text-xs opacity-70 tracking-wide">
                  Start your journey today 🚀
                </p>

              </div>

            </aside>

          </div>
        </Card>
      </section>

      {/*  SUCCESS POPUP */}
      <AlertDialog open={open}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              🎉 Registered Successfully
            </AlertDialogTitle>
            <AlertDialogDescription>
              Welcome to Blogify! Redirecting to home...
            </AlertDialogDescription>
          </AlertDialogHeader>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
