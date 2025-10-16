import React, { useEffect, useState } from "react";
import { Switch, Pagination } from "antd";
import ArticleList from "@/components/ArticleList";
import ArticleTable from "@/components/ArticleTable";
import ArticleStatistics from "@/components/ArticleStatistics";
import { Article } from "@/types/types";

const NewsPage = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [viewTable, setViewTable] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch(
          `https://api.spaceflightnewsapi.net/v4/articles/?limit=${pageSize}&offset=${
            (page - 1) * pageSize
          }&ordering=-published_at`
        );
        const data = await res.json();
        setArticles(data.results);
        setTotal(data.count);
      } catch (err) {
        console.error(err);
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    fetchArticles();
  }, [page, pageSize]);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 0" }}>
      <h2>Article Statistics</h2>
      <ArticleStatistics articles={articles} totalCount={total} />

      <div style={{ marginBottom: 16 }}>
        <strong>View as:</strong>{" "}
        <Switch
          checked={viewTable}
          onChange={setViewTable}
          checkedChildren="Table"
          unCheckedChildren="Grid"
        />{" "}
        (Switch between Table and Grid view)
      </div>

      <h2>Articles</h2>
      {viewTable ? (
        <ArticleTable articles={articles} />
      ) : (
        <ArticleList articles={articles} />
      )}

      <Pagination
        current={page}
        pageSize={pageSize}
        total={total}
        showSizeChanger
        showQuickJumper
        onChange={(p, ps) => {
          setPage(p);
          setPageSize(ps);
        }}
        style={{ textAlign: "center", marginTop: 24 }}
      />
    </div>
  );
};

export default NewsPage;
