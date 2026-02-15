import ArticleItem from "./ArticleItem";

type Article = {
  id: number;
  title: string;
  summary: string;
};

export default function ArticleList({
  articles,
  onClickRemove,
}: {
  articles: Article[];
  onClickRemove: (id: number) => void;
}) {
  return (
    <ul>
      {articles.map((article) => (
        <ArticleItem
          key={article.id}
          article={article}
          onClickRemove={onClickRemove}
        />
      ))}
    </ul>
  );
}
