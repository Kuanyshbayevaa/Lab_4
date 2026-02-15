import { useState, type ChangeEvent } from "react";
import AddArticle from "./AddArticle";
import ArticleList from "./ArticleList";

type Article = {
  id: number;
  title: string;
  summary: string;
};

export default function ArticleManager() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [title, setTitle] = useState<string>("");
  const [summary, setSummary] = useState<string>("");

  const onClickAdd = () => {
    if (!title.trim() || !summary.trim()) return;

    const newArticle: Article = {
      id: Date.now(),
      title: title.trim(),
      summary: summary.trim(),
    };

    setArticles((prev) => [newArticle, ...prev]);
    setTitle("");
    setSummary("");
  };

  const onClickRemove = (id: number) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <AddArticle
        name="Articles"
        title={title}
        summary={summary}
        onChangeTitle={(e: ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        onChangeSummary={(e: ChangeEvent<HTMLInputElement>) => setSummary(e.target.value)}
        onClickAdd={onClickAdd}
      />

      <ArticleList articles={articles} onClickRemove={onClickRemove} />
    </div>
  );
}
