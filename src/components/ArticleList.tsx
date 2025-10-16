import React from "react";
import { Row, Col } from "antd";
import ArticleCard from "./ArticleCard";
import { Article } from "../types/types";

interface Props {
  articles: Article[];
}

const ArticleList: React.FC<Props> = ({ articles }) => { /* Used AI to troubleshoot an error I was getting where the article list
  wasnt displaying in the right place and sometimes not displaying at all. */ 
  return (
    <Row gutter={[16, 16]}>
      {articles.map((a) => (
        <Col key={a.id} xs={24} sm={12} lg={8}>
          <ArticleCard article={a} />
        </Col>
      ))}
    </Row>
  );
};

export default ArticleList;
