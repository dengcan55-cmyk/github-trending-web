# GitHub 热门开源项目网站 - 部署指南

## 快速部署（推荐）

### 准备工作

1. 安装 Git：https://git-scm.com/download/win
2. 注册 GitHub 账号：https://github.com
3. 注册 Vercel 账号：https://vercel.com（用GitHub登录）

---

### 部署步骤

#### 1. 推送代码到 GitHub

打开 PowerShell 或 cmd，执行：

```bash
cd C:\Users\admin\Desktop\qhwork\agent_platform\github-trending-web

git init
git add .
git commit -m "init"

# 替换为你的GitHub用户名
git remote add origin https://github.com/YOUR_USERNAME/github-trending-web.git
git push -u origin main
```

#### 2. Vercel 部署

1. 打开 https://vercel.com
2. 点击 "Add New" → "Project"
3. 选择刚才创建的仓库 `github-trending-web`
4. 点击 "Deploy"

部署完成后会获得一个 `.vercel.app` 域名。

---

### 3. 启用自动更新（重要！）

1. 部署完成后，进入 GitHub 仓库
2. 点击 "Settings" → "Actions" → "General"
3. 确保 "Workflow permissions" 设置为 "Read and write"
4. 点击 "Save"

这样 GitHub Actions 每天会自动爬取数据并更新网站。

---

### 访问网站

部署完成后，对方只需访问你获得的 Vercel 域名即可使用，例如：
- `https://github-trending-web.vercel.app`

---

## 本地运行

```bash
cd github-trending-web
npm install
npm run dev
```

访问 http://localhost:3000

---

## 手动更新数据

```bash
npm run crawl
```

这会从 GitHub 抓取最新数据到 data/ 目录。
