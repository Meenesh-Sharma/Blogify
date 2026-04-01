
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ArticleList from "../components/ArticleList";
import { Heart } from "lucide-react";

interface Article {
  _id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  createdAt: string;
  liked?: boolean;
  saved?: boolean;
  author?: {
    firstName?: string;
    username?: string;
  };
}

export default function LikedPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLiked = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}/likes`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

       
        const validArticles = res.data.filter(
          (a: any) => a && a._id
        );

        setArticles(validArticles);
      } catch (err) {
        console.error("Failed to fetch liked articles", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLiked();
  }, []);

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 space-y-8">
      
     
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="bg-linear-to-r from-pink-500 to-red-500 p-3 rounded-full shadow-md">
          <Heart className="text-white h-6 w-6" />
        </div>

        <h1 className="text-3xl md:text-4xl font-bold">
          Liked Articles
        </h1>

        <p className="text-gray-500 text-sm max-w-md">
          All the articles you loved in one place 
        </p>
      </div>

     
      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-40 rounded-xl bg-gray-200 animate-pulse"
            />
          ))}
        </div>
      )}

     
      {!loading && articles.length === 0 && (
        <div className="flex flex-col items-center justify-center text-center py-20 space-y-4">
          <div className="bg-gray-100 p-4 rounded-full">
            <Heart className="h-8 w-8 text-gray-400" />
          </div>

          <h2 className="text-xl font-semibold">
            No liked articles yet
          </h2>

          <p className="text-gray-500 max-w-sm">
            Start exploring and like articles to see them here.
          </p>
        </div>
      )}

     
      {!loading && articles.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <ArticleList articles={articles} />
        </div>
      )}
    </div>
  );
}