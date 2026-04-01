
import ArticleCard from "./ArticleCard";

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

interface Props {
  articles: Article[];
}

export default function ArticleList({ articles }: Props) {
  if (!articles?.length) {
    return (
      <div className="text-center text-muted-foreground py-10 col-span-full">
        No articles found
      </div>
    );
  }

  return (
   <>
  {articles
    ?.filter((article) => article && article._id) // ✅ REMOVE NULL
    .map((article) => (
      <ArticleCard key={article._id} article={article} />
    ))}
</>
  );
}