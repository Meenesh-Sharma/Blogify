
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import FollowModal from "../../components/FollowModal";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

type Profile = {
  _id: string;
  firstName: string;
  lastName: string;
  username?: string;
  profession?: string;
  followersCount?: number;
  followingCount?: number;
  following?: boolean; 
};

type Article = {
  _id: string;
  title: string;
  content: string;
};

export default function DynamicProfilePage() {
  const { id } = useParams();
  const userId = typeof id === "string" ? id : Array.isArray(id) ? id[0] : undefined;

  const [profile, setProfile] = useState<Profile | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  const [openFollowers, setOpenFollowers] = useState(false);
  const [openFollowing, setOpenFollowing] = useState(false);

  // Logged-in user ID from localStorage
  const currentUserId = typeof window !== "undefined" ? localStorage.getItem("userId") : null;

  // Fetch profile and articles
  const fetchData = async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const [profileRes, articlesRes] = await Promise.all([
        api.get(`/users/${userId}`),
        api.get(`/articles/user/${userId}`),
      ]);

      setProfile(profileRes.data);
      setArticles(articlesRes.data || []);
    } catch (err) {
      console.error("Profile fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [userId]);

  // Follow / Unfollow handler
  const handleFollowToggle = async () => {
    if (!profile) return;

    // Prevent following/unfollowing yourself
    if (profile._id === currentUserId) {
      alert("You cannot follow yourself!");
      return; // STOP here
    }

    try {
      const url = `/follows/${profile._id}/${profile.following ? "unfollow" : "follow"}`;
      const res = await api.post(url);

      // Update profile following status and follower count
      setProfile((prev) =>
        prev
          ? {
            ...prev,
            following: res.data.following,
            followersCount: res.data.following
              ? (prev.followersCount || 0) + 1
              : (prev.followersCount || 1) - 1,
          }
          : prev
      );
    } catch (err: any) {
      console.error("Follow/unfollow failed:", err);
      alert(err.response?.data?.message || "Failed to follow/unfollow");
    }
  };

  if (!userId) return <p className="text-center py-20">Invalid user ID</p>;
  if (loading) return <p className="text-center py-20">Loading...</p>;
  if (!profile) return <p className="text-center py-20">User not found</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* PROFILE HEADER */}
      <div className="flex justify-between items-center">
        <div className="flex gap-5 items-center">
          <Avatar className="h-24 w-24">
            <AvatarFallback>{profile.firstName[0]}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">
              {profile.firstName} {profile.lastName}
            </h1>
            <p>{profile.profession || "No profession specified"}</p>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          {/* Follow button */}
          {currentUserId && profile._id === currentUserId ? (
            <Button size="sm" variant="outline" disabled>
              This is You
            </Button>
          ) : (
            <Button
              size="sm"
              variant={profile.following ? "outline" : "default"}
              onClick={handleFollowToggle}
            >
              {profile.following ? "Following" : "Follow"}
            </Button>
          )}

          {profile._id === currentUserId && (
            <Button size="sm" variant="outline" disabled>
              You
            </Button>
          )}

          {/* Followers / Following */}
          <Button onClick={() => setOpenFollowers(true)}>
            Followers ({profile.followersCount || 0})
          </Button>
          <Button onClick={() => setOpenFollowing(true)}>
            Following ({profile.followingCount || 0})
          </Button>
        </div>
      </div>

      {/* ARTICLES */}
      <h2 className="text-xl font-semibold">Articles ({articles.length})</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {articles.map((a) => (
          <Card key={a._id}>
            <CardContent>
              <h3 className="font-semibold">{a.title}</h3>
              <p className="text-xs line-clamp-3">{a.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FOLLOW MODALS */}
      <FollowModal
        type="followers"
        open={openFollowers}
        onOpenChange={setOpenFollowers}
        userId={userId}
      />
      <FollowModal
        type="following"
        open={openFollowing}
        onOpenChange={setOpenFollowing}
        userId={userId}
      />
    </div>
  );
}