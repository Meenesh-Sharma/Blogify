
"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

import FollowModal from "../components/FollowModal";
import EditArticleDialog from "../components/EditArticleDialog";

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

export default function ProfilePage() {
  const pathname = usePathname();
  const router = useRouter();

  const [profile, setProfile] = useState<any>(null);
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    articles: 0,
    followers: 0,
    following: 0,
  });


  const [openEditArticle, setOpenEditArticle] = useState(false);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const [openEditProfile, setOpenEditProfile] = useState(false);
  const [profileForm, setProfileForm] = useState<any>(null);

  const [openFollowers, setOpenFollowers] = useState(false);
  const [openFollowing, setOpenFollowing] = useState(false);

  const activeTab = pathname.includes("/saved")
    ? "saved"
    : pathname.includes("/liked")
      ? "likes"
      : "posts";

  /* ---------------- FETCH ---------------- */

  const fetchArticles = async () => {
    const res = await api.get("/articles/my-articles");
    setArticles(res.data || []);
    setStats((prev) => ({ ...prev, articles: res.data.length }));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await api.get("/users/profile");

        setProfile(profileRes.data);
        setProfileForm(profileRes.data);

        await fetchArticles();

        setStats((prev) => ({
          ...prev,
          followers: profileRes.data.followersCount || 0,
          following: profileRes.data.followingCount || 0,
        }));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  /* ---------------- FILTER ---------------- */

  const filteredArticles = articles.filter((a) => {
    if (activeTab === "posts") return true;
    if (activeTab === "saved") return a.saved;
    if (activeTab === "likes") return a.liked;
    return true;
  });

  /* ---------------- DELETE ---------------- */

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/articles/${id}`);
      setArticles((prev) => prev.filter((a) => a._id !== id));
      setStats((prev) => ({ ...prev, articles: prev.articles - 1 }));
    } catch (err) {
      console.error(err);
    }
  };

  /* ---------------- PROFILE UPDATE ---------------- */

  const handleUpdateProfile = async () => {
    try {
      const res = await api.put("/users/profile", profileForm);
      setProfile(res.data);
      setOpenEditProfile(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!profile) return <div className="text-center py-20">No profile</div>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* HEADER */}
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

        <div className="flex gap-2">
          <Button onClick={() => setOpenEditProfile(true)}>
            Edit Profile
          </Button>
          <Button onClick={() => router.push("/article/create")}>
            Add Article
          </Button>
        </div>
      </div>

      {/* STATS */}
      <div className="flex gap-6">
        <Stat label="Articles" value={stats.articles} />
        <button onClick={() => setOpenFollowers(true)}>
          <Stat label="Followers" value={stats.followers} />
        </button>
        <button onClick={() => setOpenFollowing(true)}>
          <Stat label="Following" value={stats.following} />
        </button>
      </div>

      {/* TABS */}
      <div className="flex gap-4 border-b">
        <TabButton active={activeTab === "posts"} href="/profile">
          Posts
        </TabButton>
        <TabButton active={activeTab === "saved"} href="/saved">
          Saved
        </TabButton>
        <TabButton active={activeTab === "likes"} href="/liked">
          Likes
        </TabButton>
      </div>

      {/* ARTICLES */}
      <div className="grid md:grid-cols-3 gap-4">
        {filteredArticles.map((a) => (
          <Card
            key={a._id}
            onClick={() => router.push(`/article/${a._id}`)} // ✅ NAVIGATE
            className="cursor-pointer hover:shadow-lg transition"
          >
            <CardContent className="p-4 space-y-2">
              <h3 className="font-semibold">{a.title}</h3>

              <div
                className="text-xs line-clamp-3 prose"
                dangerouslySetInnerHTML={{ __html: a.content }}
              />

              {/* ACTION BUTTONS */}
              <div className="flex gap-2 mt-2">
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation(); // ❗ PREVENT CARD CLICK
                    setSelectedArticleId(a._id);
                    setOpenEditArticle(true);
                  }}
                >
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  onClick={(e) => {
                    e.stopPropagation(); // ❗ PREVENT CARD CLICK
                    handleDelete(a._id);
                  }}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* FOLLOW MODALS */}
      <FollowModal
        type="followers"
        open={openFollowers}
        onOpenChange={setOpenFollowers}
        userId={profile._id}
      />
      <FollowModal
        type="following"
        open={openFollowing}
        onOpenChange={setOpenFollowing}
        userId={profile._id}
      />


      <EditArticleDialog
        open={openEditArticle}
        setOpen={setOpenEditArticle}
        articleId={selectedArticleId}
        onSuccess={fetchArticles}
      />

      {/* EDIT PROFILE */}
      <Dialog open={openEditProfile} onOpenChange={setOpenEditProfile}>
        <DialogContent>
          <DialogTitle>Edit Profile</DialogTitle>

          <Input
            placeholder="First Name"
            value={profileForm?.firstName || ""}
            onChange={(e) =>
              setProfileForm({ ...profileForm, firstName: e.target.value })
            }
          />
          <Input
            placeholder="Last Name"
            value={profileForm?.lastName || ""}
            onChange={(e) =>
              setProfileForm({ ...profileForm, lastName: e.target.value })
            }
          />
          <Input
            placeholder="Profession"
            value={profileForm?.profession || ""}
            onChange={(e) =>
              setProfileForm({ ...profileForm, profession: e.target.value })
            }
          />

          <Button onClick={handleUpdateProfile}>
            Update Profile
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ---------------- SMALL COMPONENTS ---------------- */

function Stat({ label, value }: any) {
  return (
    <div>
      <p className="font-bold">{value}</p>
      <p className="text-sm">{label}</p>
    </div>
  );
}

function TabButton({ active, href, children }: any) {
  return (
    <Link
      href={href}
      className={`pb-2 ${active ? "border-b-2 border-blue-500" : "text-gray-400"
        }`}
    >
      {children}
    </Link>
  );
}