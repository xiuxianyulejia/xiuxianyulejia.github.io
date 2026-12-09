# 我的技术博客

基于 **Hugo + GitHub Pages + GitHub Actions** 的最小个人技术博客。

## 目录结构

```
tech-blog/
├── .github/workflows/deploy.yml  # 自动部署工作流
├── config.toml                   # 站点配置
├── content/
│   ├── _index.md                 # 首页内容
│   └── posts/                    # 文章目录（Markdown）
├── layouts/                      # 模板（首页/列表/文章页）
├── archetypes/default.md         # 新文章模板
└── .gitignore
```

## 怎么用

1. 在 `content/posts/` 下新建 `.md` 文件写文章（参考 `hello-world.md`）。
2. `git add . && git commit -m "新文章" && git push`
3. GitHub Actions 自动构建并部署，等待几十秒后浏览器访问即可。

## 待办

- [ ] 把 `config.toml` 里的 `YOUR_USERNAME` 替换成真实 GitHub 用户名。
- [ ] 在 GitHub 上创建同名仓库并添加远程地址。
- [ ] 在仓库 Settings → Pages 里把来源设为 GitHub Actions。
