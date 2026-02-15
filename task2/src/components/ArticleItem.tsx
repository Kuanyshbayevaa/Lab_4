import { useState, type MouseEvent } from "react";

type Article = {
  id: number;
  title: string;
  summary: string;
};

export default function ArticleItem({
  article,
  onClickRemove,
}: {
  article: Article;
  onClickRemove: (id: number) => void;
}) {
  const [isOpened, setIsOpened] = useState(false);

  const onClickToggle = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpened((prev) => !prev);
  };

  return (
    <li>
      <a href={`#${article.id}`} title="Toggle Summary" onClick={onClickToggle}>
        {article.title}
      </a>

      <button onClick={() => onClickRemove(article.id)}>×</button>

      <p style={{ display: isOpened ? "block" : "none" }}>{article.summary}</p>
    </li>
  );
}
