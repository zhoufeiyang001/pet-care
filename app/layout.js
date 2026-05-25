import "./globals.css";

export const metadata = {
  title: "泡泡爪 Paw Spa | 宠物洗护预约",
  description: "宠物洗护、造型、皮毛护理预约页面。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
