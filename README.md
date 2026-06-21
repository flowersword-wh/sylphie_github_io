# Sylphie - 个人博客

现代科技风个人博客，基于 Hugo 构建。

## 文章管理指南

### 写新文章

在对应的文件夹下创建 `.md` 文件：

- **项目记录** → `content/projects/我的项目.md`
- **说说杂谈** → `content/notes/我的想法.md`
- **图片墙** → `content/gallery/我的图集/index.md`

### 文章格式

每篇文章开头写上：

```markdown
---
title: "文章标题"
date: 2024-06-21
category: "分类名"
tags: ["标签1", "标签2"]
---

文章内容写在这里...
```

### 图片

- 头像：替换 `static/images/avatar.png`（推荐 200x200）
- 图片墙：在文章文件夹里放图片，封面图命名为 `cover.jpg`

## 本地运行

```bash
# 安装 Hugo: https://gohugo.io/installation/
hugo server
# 浏览器打开 http://localhost:1313
```

## 部署

推送到 GitHub main 分支，Actions 自动部署到 Pages。
