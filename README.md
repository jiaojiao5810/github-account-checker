# GitHub Account Checker

一个简单的 Next.js 小工具，用来批量检测 GitHub 用户名是否正常（HTTP 200）。

## 使用方法

1. 安装依赖：

```bash
npm install
# 或
pnpm install
# 或
yarn
```

2. 可选：在本地或 Vercel 中设置环境变量 `GITHUB_TOKEN`，使用你的任意一个 GitHub 个人访问令牌（PAT），可以减少频率限制。

3. 本地开发：

```bash
npm run dev
```

打开浏览器访问 http://localhost:3000

4. 部署到 Vercel

- 将整个项目推送到 GitHub
- 在 Vercel 中 `New Project` -> 选择该仓库 -> 部署
- 在 Vercel 项目 Settings -> Environment Variables 中设置 `GITHUB_TOKEN`（可选）

部署完成后，访问 Vercel 提供的 URL 即可使用。