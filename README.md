# Rimeverie

Rimeverie 是公开的个人作品与学习记录站点，使用 Hugo 构建，计划发布至 [GitHub Pages](https://flowersword-wh.github.io/Aisen/)。目前展示一个精选项目，并预留学习日志和公开随笔栏目；没有图片墙或私人日记栏目。

## 内容放在哪里

| 内容 | 文件位置 | 用途 |
| --- | --- | --- |
| 项目详情 | `content/projects/*.md` | 项目介绍、技术事实和仓库链接 |
| 学习日志 | `content/learning/*.md` | 技术笔记、实践过程和阶段总结 |
| 公开随笔 | `content/notes/*.md` | 愿意公开发表的文章 |
| 关于页 | `content/about/_index.md` | 站点介绍与公开资料 |

各栏目的 `_index.md` 是栏目介绍，不是普通文章。新文章请另建 `.md` 文件，例如 `content/learning/tcp-notes.md`；文件名宜使用简短的英文及连字符。修改现有项目时，可直接编辑 [`content/projects/the-drift-jaeger-tech.md`](content/projects/the-drift-jaeger-tech.md)。页面上的“我的贡献”只有在项目 front matter 中明确填写 `contribution` 时才会出现，请仅写能核实的个人工作。

项目详情的 front matter 示例（仓库中已有文章使用这些字段）：

```yaml
---
title: "The-Drift.Jaeger-tech"
date: 2026-10-14
subtitle: "基于 Winsock TCP 的目录与文件同步实验"
category: "系统与网络"
tags: ["Rust", "C++17", "TCP", "Windows"]
featured: true
repoOwner: "flowersword-wh"
repoName: "The-Drift.Jaeger-tech"
repoURL: "https://github.com/flowersword-wh/The-Drift.Jaeger-tech"
fallbackDescription: "基于 Windows Winsock TCP 的目录文件同步实验项目。"
fallbackLanguage: "Rust"
---
```

学习日志和随笔可从下面的模板开始（把日期、标题与正文换成真实内容）：

```markdown
---
title: "一篇学习记录"
date: 2026-10-14
category: "学习笔记"
tags: ["TCP"]
---

这里写公开的正文。
```

请只把准备公开的文字和素材提交到这个仓库。私人日记、草稿中的敏感信息、凭据、个人联系方式等不要放进 `content/` 及其他会被 Git 跟踪的目录；公开站点的仓库历史也可能保留曾经提交的内容。

## GitHub 项目资料

首页只精选 [`flowersword-wh/The-Drift.Jaeger-tech`](https://github.com/flowersword-wh/The-Drift.Jaeger-tech)。GitHub Actions 在每次部署构建前读取该仓库的名称、简介、主要语言与链接，临时写入 `data/github/the_drift.json`，供项目卡片使用。这个文件已被 Git 忽略，不需要手工维护，也不会替代项目详情的 Markdown 正文。

如果 API 请求失败、超时或缺少必要字段，部署仍继续，卡片使用 Markdown 中的 `repoName`、`fallbackDescription`、`fallbackLanguage` 和 `repoURL`。本地没有该临时 JSON 时也使用同样的回退值。因此，改动仓库展示资料时请同时检查这些字段是否准确；GitHub 简介和主要语言不等同于个人贡献说明。

## 本地预览

安装 **Hugo Extended 0.126.0**，在仓库根目录运行：

```powershell
hugo server
```

打开终端给出的本地地址。站点配置了 `/Aisen/` 子路径，通常是 `http://localhost:1313/Aisen/`。生产构建可运行 `hugo --minify`，生成文件位于 `public/`（已被 Git 忽略）。本地预览无需 GitHub API 或密钥。

## 发布

部署工作流位于 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：推送到 `main` 或手动触发后，GitHub Actions 用 Hugo Extended 0.126.0 构建并部署到 GitHub Pages。计划发布地址是 <https://flowersword-wh.github.io/Aisen/>。提交或推送前请先预览页面，并再次确认公开内容、项目事实与链接。
