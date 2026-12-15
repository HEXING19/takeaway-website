# Takeaway Website

[Takeaway](https://github.com/HEXING19/bot-less-releases/releases) 官网与交互式产品展示站 —— 专为 macOS 打造的高密度会议纪要。

## 技术栈

- React 19 + TypeScript + Vite 6
- Tailwind CSS v4 + Framer Motion + Lucide Icons
- 托管部署：Cloudflare Workers Static Assets

## 本地开发

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
```

构建产物输出在 `dist/` 目录，页面内 macOS 安装包下载链接会自动从 [`HEXING19/bot-less-releases`](https://github.com/HEXING19/bot-less-releases/releases) 读取最新 Release `.dmg`。
