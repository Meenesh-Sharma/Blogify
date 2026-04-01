
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Bookmark } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Article {
  _id: string;
  title: string;
  description?: string;
  content?: string;
  thumbnail?: string;
  createdAt: string;
  liked?: boolean;
  saved?: boolean;
  author?: {
    firstName?: string;
    lastName?: string;
    username?: string;
  };
}

interface ArticleCardProps {
  article: Article;
}
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

function getTimeAgo(date: string) {
  const now = new Date();
  const past = new Date(date);
  const diff = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)} day ago`;
  if (diff < 2592000) return `${Math.floor(diff / 604800)} week ago`;

  return `${Math.floor(diff / 2592000)} month ago`;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const router = useRouter();

  const [liked, setLiked] = useState(!!article.liked);
  const [saved, setSaved] = useState(!!article.saved);
  const [likeLoading, setLikeLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  /* ✅ Author Name (Best Version) */
  const authorName =
    article.author?.firstName && article.author?.lastName
      ? `${article.author.firstName} ${article.author.lastName}`
      : article.author?.username || "Unknown";

  /* ✅ Use content OR description */
  const text = article.content || article.description || "";

  const plainText = text.replace(/<[^>]*>/g, "");

  /* ✅ Reading Time */
  const readingTime = Math.max(
    1,
    Math.ceil(plainText.split(/\s+/).length / 200)
  );

  /* ---------------- ACTIONS ---------------- */

  const toggleLike = async () => {
    if (likeLoading) return;
    try {
      setLikeLoading(true);
      const res = await api.post(`/likes/${article._id}`);
      setLiked(res.data.liked);
    } catch (err) {
      console.error("Like failed", err);
    } finally {
      setLikeLoading(false);
    }
  };

  const toggleSave = async () => {
    if (saveLoading) return;
    try {
      setSaveLoading(true);
      const res = await api.post(`/saves/${article._id}`);
      setSaved(res.data.saved);
    } catch (err) {
      console.error("Save failed", err);
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <Card
      onClick={() => router.push(`/article/${article._id}`)}
      className="group cursor-pointer hover:shadow-lg hover:-translate-y-1 transition rounded-xl overflow-hidden"
    >
      <div className="flex flex-col md:flex-row">
        {/* LEFT CONTENT */}
        <div className="flex-1 p-4 space-y-3">
          <h2 className="text-lg font-semibold group-hover:underline">
            {article.title}
          </h2>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {plainText}
          </p>

          {/* AUTHOR + META */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Avatar className="h-6 w-6">
                <AvatarFallback>{authorName[0]}</AvatarFallback>
              </Avatar>

              <span>
                
                {getTimeAgo(article.createdAt)} · {authorName}
              </span>
            </div>

            {/* ACTION BUTTONS */}
            <div
              className="flex gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                variant="ghost"
                size="icon"
                disabled={likeLoading}
                onClick={toggleLike}
              >
                <Heart
                  className={`h-4 w-4 transition ${
                    liked
                      ? "fill-red-500 text-red-500 scale-110"
                      : "text-muted-foreground hover:text-red-500"
                  }`}
                />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                disabled={saveLoading}
                onClick={toggleSave}
              >
                <Bookmark
                  className={`h-4 w-4 transition ${
                    saved
                      ? "fill-primary text-primary scale-110"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                />
              </Button>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        {article.thumbnail && (
          <div className="relative h-44 w-full md:h-auto md:w-56 shrink-0">
            <Image
              src={article.thumbnail}
              alt={article.title}
              fill
              className="object-cover"
            />
          </div>
        )}
      </div>
    </Card>
  );
}