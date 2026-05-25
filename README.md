# 宠物店预约页

这是一个 Next.js 宠物洗护预约页面，适合部署到 Vercel。

## 本地运行

```bash
npm install
npm run dev
```

## 微信预约配置

简单版不会接数据库。顾客提交表单后，页面会生成一段预约信息并复制到剪贴板，引导顾客发到店长微信。

1. 把店长微信二维码图片放到 `public/assets/wechat-qr.png`
2. 复制 `.env.example` 为 `.env.local`
3. 修改微信号：

```bash
NEXT_PUBLIC_WECHAT_ID=你的微信号
NEXT_PUBLIC_WECHAT_QR=/assets/wechat-qr.png
```

## 部署到 Vercel

1. 把项目上传到 GitHub
2. 登录 Vercel 并导入这个 GitHub 仓库
3. Framework Preset 选择 `Next.js`
4. Build Command 使用 `npm run build`
5. Output Directory 留空
6. 在 Vercel 的 Environment Variables 里添加：

```bash
NEXT_PUBLIC_WECHAT_ID=你的微信号
NEXT_PUBLIC_WECHAT_QR=/assets/wechat-qr.png
```

7. 点击 Deploy

每次修改代码并推送到 GitHub 后，Vercel 会自动重新部署。
