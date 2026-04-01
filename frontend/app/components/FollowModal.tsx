
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

type User = {
  _id: string;
  firstName: string;
  lastName: string;
  username: string;
  avatar?: string;
  following?: boolean;
};

type FollowModalProps = {
  type: "followers" | "following";
  open: boolean;
  onOpenChange: (val: boolean) => void;
  userId: string;
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default function FollowModal({ type, open, onOpenChange, userId }: FollowModalProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  const currentUserId = typeof window !== "undefined" ? localStorage.getItem("userId") : null;

  const fetchUsers = async () => {
    if (!userId) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/follows/${userId}/${type}`);
      const usersWithFlag: User[] = res.data.map((u: User) => ({
        ...u,
        following: u.following || false,
      }));
      setUsers(usersWithFlag);
    } catch (err: any) {
      console.error("Failed to fetch users:", err);
      setError(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) fetchUsers();
  }, [open, userId]);

  const handleFollowToggle = async (id: string, isCurrentlyFollowing: boolean) => {
    try {
      const url = `/follows/${id}/${isCurrentlyFollowing ? "unfollow" : "follow"}`;
      const res = await api.post(url);

      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, following: res.data.following } : u))
      );
    } catch (err: any) {
      console.error("Follow/unfollow failed:", err);
      alert(err.response?.data?.message || "Failed to follow/unfollow");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-96 max-h-96 overflow-auto">
        <DialogTitle className="capitalize mb-4">
          {type === "followers" ? "Followers" : "Following"}
        </DialogTitle>

        {loading ? (
          <p className="text-center text-muted-foreground">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : users.length === 0 ? (
          <p className="text-center text-muted-foreground">No {type} yet</p>
        ) : (
          <div className="space-y-3">
            {users.map((user) => (
              <div
                key={user._id}
                className="flex items-center justify-between border rounded-lg p-3"
              >
                <div
                  className="flex items-center gap-3 cursor-pointer p-2 rounded"
                  onClick={() => router.push(`/profile/${user._id}`)}
                >
                  <Avatar>
                    <AvatarFallback>{user.firstName?.[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">
                      {user.firstName} {user.lastName}
                    </p>
                  </div>
                </div>

                {user._id !== currentUserId && (
                  <Button
                    size="sm"
                    variant={user.following ? "outline" : "default"}
                    onClick={() => handleFollowToggle(user._id, user.following || false)}
                  >
                    {user.following ? "Following" : "Follow"}
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}