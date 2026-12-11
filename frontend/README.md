# Qiling Storefront 官网

面向团队的桌面工作台「Qiling Storefront」品牌官网，内置站点内容可视化后台。深色基底 + 信号青强调，中文 UI。

## 技术栈

- **Next.js 15**（App Router）
- **TypeScript**
- **Tailwind CSS 3**（设计 token 集中在 `tailwind.config.ts` + `app/globals.css`）
- 无运行时 UI 依赖，图标为手写内联 SVG

## 快速开始

```bash
npm install
npm run dev
```

打开 http://localhost:3000 查看。构建生产版本：

```bash
npm run build
npm run start
```

## 内容管理后台

运营 / 自己无需改代码即可维护站点内容（更新公告、下载发布、外链、站点信息、产品能力）。

### 登录

- 后台地址：`/admin`（未登录会自动跳到 `/admin/login`）。
- 仅本地开发（`NODE_ENV !== "production"`）允许默认口令 `qiling-storefront-admin`；**生产构建（`NODE_ENV=production`）若未配置 `ADMIN_PASSWORD` 与 `ADMIN_SESSION_SECRET` 将 fail-closed 锁定后台登录**。
- 修改口令：项目根目录新建 `.env.local`（可从 `.env.example` 复制）：

```bash
ADMIN_PASSWORD=你的强口令
ADMIN_SESSION_SECRET=一段随机字符串
```

改完重启开发服务。登录态为 8 小时的 httpOnly Cookie，`/admin/*` 与 `/api/admin/*` 由 `middleware.ts` 统一保护。

### 数据文件

- 全部可编辑内容存放在 **`data/site-content.json`**（单一数据源）。
- 后台经 `PUT /api/admin/content` 写入，写入前服务端做 schema 校验（含 SHA-256 需 64 位十六进制、公告 id 唯一等）。
- 每次保存前会自动把上一份备份为 `data/site-content.json.bak`。

### 生效方式（方案 A：本地 JSON）

- **本地开发（`npm run dev`）**：后台保存后前台随即刷新生效。
- **生产（`npm run build && npm run start`）**：JSON 会被打包，编辑后需重新构建 / 部署。
- **只读部署环境**（部分 Serverless 只读文件系统）：写入会失败并给出提示；此时改用「本地 / CI 编辑 JSON → 重新部署」流程，或后续切换方案 B（SQLite / Prisma）。

### 备份建议

- `data/site-content.json` 建议纳入 Git；每次大改前先提交一版。
- 服务器上可定时把该文件与 `.bak` 复制到备份目录。

### 后台分区

- **仪表盘** `/admin`：当前版本、公告数、外链齐全度（缺教程 / 视频等标黄）。
- **更新公告** `/admin/releases`：增删改、置顶、标签筛选、搜索、正文实时预览。
- **下载发布** `/admin/downloads`：版本 / 渠道 / 多平台构建、SHA-256 校验、「设为当前正式版」、下载卡预览。
- **外链** `/admin/links`、**站点信息** `/admin/site`、**产品能力** `/admin/capabilities`。

## 目录结构

```
app/
  layout.tsx            根布局：字体链接 + 头部 + 页脚 + 元信息
  globals.css           设计 token 与基础样式
  page.tsx              首页
  capabilities/page.tsx 产品能力
  changelog/            更新与公告
  download/page.tsx     下载 + 教程锚点
  members/page.tsx      成员中心（卡密演示壳）
lib/
  content.ts            站点内容与信息架构（品牌 / 能力 / 发布）
```

## 内容维护

文案、版本、SHA-256、外链统一通过管理后台或 [`data/site-content.json`](data/site-content.json) 维护（[`lib/content.ts`](lib/content.ts) 仅保留类型定义与初始兜底结构）。当前对齐仓库 **POW 5.0.3**。

## 说明

- 下载默认指向 GitHub Releases；教程 PDF / 宣传视频可在 `links` 中补全。
- 成员登录为纯前端演示，未接入真实卡密后端。
