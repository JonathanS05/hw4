import React from "react";
import { Layout, Menu } from "antd";
import { MenuInfo } from "rc-menu/lib/interface";
import { useRouter } from "next/router";

const { Header } = Layout;

const CustomHeader = () => {
  // Define navigation menu items
  const menuItems: { key: string; label: string; href: string }[] = [
    { key: "0", label: "Home", href: "/" },
    { key: "1", label: "News", href: "/news" },
    { key: "2", label: "About", href: "/about" },
  ];

  const router = useRouter();
  const selectedKey = menuItems
    .findIndex((item) => item.href === router.pathname)
    .toString();

  const handleClick = (e: MenuInfo) => {
    const parsedKey = parseInt(e.key);
    if (parsedKey < 0 || parsedKey >= menuItems.length) return;
    router.push(menuItems[parsedKey].href);
  };

  // Header UI
  return (
    <Header
      style={{
        display: "flex",
        alignItems: "center",
        background: "#001529",
        padding: 0,
      }}
    >
      <div style={{ flex: 1, maxWidth: 1200, margin: "0 auto" }}>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          onClick={handleClick}
          items={menuItems.map((item) => ({
            key: item.key,
            label: item.label,
          }))}
          style={{
            background: "#001529",
            borderBottom: "none",
            lineHeight: "64px",
          }}
        />
      </div>
    </Header>
  );
};

export default CustomHeader;
