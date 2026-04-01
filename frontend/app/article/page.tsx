
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import ArticleCard from "../components/ArticleCard";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import Link from "next/link";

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

export default function ArticlesPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q");

  const [articles, setArticles] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]); // Users in search
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  // FOLLOW / UNFOLLOW FUNCTION
  const handleFollow = async (userId: string) => {
    try {
      const res = await api.post(`/follows/${userId}`);
      console.log("Follow status:", res.data.following);

      // Update local users state
      setUsers((prev) =>
        prev.map((user) =>
          user._id === userId
            ? { ...user, isFollowing: res.data.following }
            : user
        )
      );
    } catch (err) {
      console.error("Follow failed", err);
    }
  };

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);

      try {
        let res;

        // SEARCH MODE
        if (query) {
          res = await api.get(`/search?q=${query}`);
          setArticles(res.data.articles || []);

          // Add a flag for each user if already following
          const usersWithFollow = (res.data.users || []).map((user: any) => ({
            ...user,
            isFollowing: user.isFollowing || false,
          }));
          setUsers(usersWithFollow);
          setTotalPages(1); // disable pagination for search
        } 
        // NORMAL MODE
        else {
          res = await api.get(`/articles?page=${page}`);
          if (Array.isArray(res.data)) {
            setArticles(res.data);
            setTotalPages(1);
          } else {
            setArticles(res.data.articles);
            setTotalPages(res.data.totalPages);
          }
          setUsers([]); // reset users
        }
      } catch (error) {
        console.error("Failed to fetch", error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [page, query]);

  return (
    <div className="mx-auto max-w-6xl px-3 md:px-6 py-10 space-y-10">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold">
          {query ? `Search results for "${query}"` : "Explore Articles"}
        </h1>
        <p className="text-muted-foreground mt-2">
          {query
            ? "Showing filtered results"
            : "Discover insights, tutorials, and stories from developers"}
        </p>
      </div>

      {loading ? (
        <p className="text-center text-muted-foreground">Loading...</p>
      ) : (
        <>
          {/* USERS SECTION */}
          {query && users.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Users</h2>
              <div className="space-y-3">
                {users.map((user) => (
                  <Link
                    key={user._id}
                    href={`/profile/${user._id}`}
                    className="flex items-center justify-between border p-3 rounded-lg w-50 border-white transition"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{user.firstName?.[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">
                          {user.firstName} {user.lastName}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* ARTICLES */}
          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
            {articles.length > 0 ? (
              articles.map((article) => (
                <ArticleCard key={article._id} article={article} />
              ))
            ) : (
              <p className="col-span-full text-center text-muted-foreground">
                No articles found
              </p>
            )}
          </div>
        </>
      )}

      {/* PAGINATION */}
      {!query && totalPages > 1 && (
        <div className="flex flex-wrap justify-center gap-2 pt-6">
          <Button
            size="sm"
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Button
              key={p}
              size="sm"
              variant={p === page ? "default" : "outline"}
              onClick={() => setPage(p)}
            >
              {p}
            </Button>
          ))}

          <Button
            size="sm"
            variant="outline"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}