import React from "react";
import { Card } from "antd";
import { Article } from "../types/types";

const fallbackSrc = "/assets/404.png";

interface Props {
  article: Article;
}

const ArticleCard: React.FC<Props> = ({ article }) => {
  const { title, summary, image_url, published_at, url } = article;

  const onError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = fallbackSrc;
  };

  return (
    <Card /* Used AI to go through certain antd features since I am not familiar such as card. */ 
      hoverable
      onClick={() => window.open(url, "_blank")}
      style={{ width: "100%", cursor: "pointer" }}
      cover={
        <img
          alt={title}
          src={image_url || fallbackSrc}
          onError={onError}
          style={{ objectFit: "cover", height: 220 }}
        />
      }
    >
      <Card.Meta
        title={title}
        description={
          <>
            <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>
              {new Date(published_at).toLocaleString()}
            </div>
            <div
              style={{
                maxHeight: 64,
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {summary}
            </div>
          </>
        }
      />
    </Card>
  );
};

export default ArticleCard;
