import React from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Article } from "../types/types";

interface Props {
  articles: Article[];
}

const ArticleTable: React.FC<Props> = ({ articles }) => {
  const columns: ColumnsType<Article> = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <a href={record.url} target="_blank" rel="noreferrer">
          {text}
        </a>
      ),
    },
    {
      title: "Published",
      dataIndex: "published_at",
      key: "published_at",
      render: (val) => new Date(val).toLocaleString(), /* Used AI to polish code in this file majorly, because my code was redundant and excessive. 
      I used AI to reorganize code for readiblity and remove redundant calls as its a frequent mistake I make. An example of this is 
      forgetting which files called which and I was sometimes displaying information on multiple pages such as the home and news page when it only
      needed to be on one. */
    },
    {
      title: "News Site",
      dataIndex: "newsSite",
      key: "newsSite",
    },
    {
      title: "Summary",
      dataIndex: "summary",
      key: "summary",
      render: (text) => (
        <div
          style={{
            maxWidth: 400,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </div>
      ),
    },
  ];

  return <Table dataSource={articles} columns={columns} rowKey="id" pagination={false} />;
};

export default ArticleTable;
