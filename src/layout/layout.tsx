import React from "react"; /* Used AI to modify this file when troubleshooting because I was having trouble 
having things appear properly. I pasted the error message into AI and asked for possible solutions. */
import { Layout } from "antd";
import CustomHeader from "./header";

const { Content, Footer } = Layout;

const LayoutComponent = ({ children }: { children: React.ReactNode }) => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <CustomHeader />
      <Content style={{ padding: "2rem" }}>{children}</Content>
      <Footer style={{ textAlign: "center" }}>
        © {new Date().getFullYear()} Space! News
      </Footer>
    </Layout>
  );
};

export default LayoutComponent;
