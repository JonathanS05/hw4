import React, { useMemo } from "react";
import { Card, Row, Col, Empty } from "antd";
import { Article } from "../types/types";

interface Props {
  articles: Article[];
  totalCount?: number;
}

const ArticleStatistics: React.FC<Props> = ({ articles, totalCount = 0 }) => {
  const stats = useMemo(() => {
    const sources = new Set<string>();
    const dates: number[] = [];
    let featuredCount = 0;

    articles.forEach((a) => {
      if (a.news_site) sources.add(a.news_site);
      if (a.published_at) dates.push(new Date(a.published_at).getTime());
      if ((a as any).featured) featuredCount++;
    });

    const earliest = dates.length
      ? new Date(Math.min(...dates)).toLocaleDateString()
      : "Invalid Date";
    const latest = dates.length
      ? new Date(Math.max(...dates)).toLocaleDateString()
      : "Invalid Date";

    return {
      uniqueSources: Array.from(sources),
      earliest,
      latest,
      featuredCount,
    };
  }, [articles]);

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} md={8}>
        <Card title="Unique News Sources">
          {stats.uniqueSources.length ? (
            <ul style={{ paddingLeft: 20 }}>
              {stats.uniqueSources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ) : (
            <Empty description="No data" image={Empty.PRESENTED_IMAGE_SIMPLE} />
          )}
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card title="Date Range of Articles">
          <p>Earliest: {stats.earliest}</p>
          <p>Latest: {stats.latest}</p>
        </Card>
      </Col>
      <Col xs={24} md={8}>
        <Card title="Number of Featured Articles">
          <p>Count: {stats.featuredCount}</p>
        </Card>
      </Col>
    </Row>
  );
};

export default ArticleStatistics;
