"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function SearchResults({ users, articles, onFollow }: any) {
  return (
    <div className="space-y-8">

      {/* USERS */}
      {users?.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-3">Users</h2>

          <div className="space-y-3">
            {users.map((user: any) => (
              <div
                key={user._id}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>
                      {user.firstName?.[0]}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <p className="font-medium">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      @{user.username}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      )}

      {/* ARTICLES */}
      {articles?.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold mb-3">Articles</h2>

          <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6">
            {articles.map((article: any) => (
              <div key={article._id}>
                {/* reuse your existing card */}
                {/* <ArticleCard article={article} /> */}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}