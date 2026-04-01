// "use client";

// import { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import axios from "axios";

// import { Card } from "@/components/ui/card";


// interface Article {
//   _id: string;
//   title: string;
//   content: string;
//   createdAt: string;
//   author?: {
//     firstName?: string;
//     username?: string;
//   };
//   liked?: boolean;
//   saved?: boolean;
// }

// /* ---------------- API ---------------- */

// const api = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_URL,
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default function SingleArticlePage() {
//   const { id } = useParams();

//   const [article, setArticle] = useState<Article | null>(null);
//   const [liked, setLiked] = useState(false);
//   const [saved, setSaved] = useState(false);
//   const [loading, setLoading] = useState(true);


//   useEffect(() => {
//     if (!id) return;

//     const fetchArticle = async () => {
//       try {
//         const res = await api.get(`/articles/${id}`);
//         setArticle(res.data);
//         setLiked(!!res.data.liked);
//         setSaved(!!res.data.saved);
//       } catch (error) {
//         console.error("Failed to fetch article", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchArticle();
//   }, [id]);


//   if (loading) {
//     return (
//       <div className="mx-auto max-w-4xl px-4 py-20 text-center text-muted-foreground">
//         Loading article...
//       </div>
//     );
//   }

//   if (!article) {
//     return (
//       <div className="mx-auto max-w-4xl px-4 py-20 text-center text-red-500">
//         Article not found
//       </div>
//     );
//   }

//   const authorName =
//     article.author?.firstName ||
//     article.author?.username ||
//     "Anonymous";

//   const formattedDate = new Date(article.createdAt).toLocaleDateString(
//     "en-IN",
//     {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     }
//   );

//   return (
//     <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">

//       {/* ARTICLE HEADER */}
//       <div className="space-y-4">
//         <h1 className="text-4xl md:text-5xl font-bold leading-tight">
//           {article.title}
//         </h1>

//         <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
//           <p>
//             By{" "}
//             <span className="font-medium text-foreground">
//               {authorName}
//             </span>{" "}
//             · {formattedDate}
//           </p>

         
//         </div>
//       </div>

//       {/* ARTICLE CONTENT */}
//      <Card className="p-6 md:p-8hook">
//   <div
//     className="prose prose-lg prose-gray max-w-none"
//     dangerouslySetInnerHTML={{ __html: article.content }}
//   />
// </Card>

//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

import { Card } from "@/components/ui/card";

interface Article {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
  author?: {
    firstName?: string;
    username?: string;
  };
  liked?: boolean;
  saved?: boolean;
}

/* ---------------- API ---------------- */

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default function SingleArticlePage() {
  const { id } = useParams();

  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchArticle = async () => {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (error) {
        console.error("Failed to fetch article", error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-muted-foreground">
        Loading article...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-red-500">
        Article not found
      </div>
    );
  }

  const authorName =
    article.author?.firstName ||
    article.author?.username ||
    "Anonymous";

  const formattedDate = new Date(article.createdAt).toLocaleDateString(
    "en-IN",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">

      {/* 🔥 HEADER */}
      <div className="space-y-4">
        <div className="h-1 w-20 bg-linear-to-r from-blue-500 to-purple-500 rounded-full" />

        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            By{" "}
            <span className="font-medium text-foreground">
              {authorName}
            </span>{" "}
            · {formattedDate}
          </p>
        </div>
      </div>

      {/* 🔥 CONTENT */}
     <Card className="p-6 md:p-10 shadow-sm border">
  <Card className="p-6 md:p-10 shadow-sm border">
  <div
    className="
      prose prose-lg max-w-none

      prose-ul:list-disc
      prose-ol:list-decimal
      prose-li:ml-5
      prose-li:my-1

      prose-strong:font-semibold
      prose-underline:underline

      prose-p:leading-relaxed
    "
    dangerouslySetInnerHTML={{ __html: article.content }}
  />
</Card>
</Card>

    </div>
  );
}