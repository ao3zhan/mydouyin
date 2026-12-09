# mydouyin.com.cn 部署与维护说明

静态站点，无需构建步骤，直接把本目录作为网站根目录即可。

## 目录结构

```
/
├── index.html                 首页
├── docs.html                  使用教程
├── devices.html               设备要求
├── faq.html                   常见问题与排查
├── report.html                投诉与版权（右下角悬浮按钮）
├── blog.html                  文章列表
├── blog/                      文章正文（v0.3.0 解读 / 红果实现 / 性能 / 代理）
├── privacy.html               隐私政策
├── terms.html                 使用条款
├── 404.html                   自定义 404 页（任意错误地址）
├── go/download/index.html     下载页（所有下载按钮跳转夸克网盘）
├── robots.txt / sitemap.xml / CNAME
└── assets/
    ├── css/site.css           全站样式
    ├── css/pages.css          教程页与设备页补充样式
    ├── js/site.js             抽屉菜单、回到顶部、进场动画
    └── images/                应用图标与仓库内实机截图（webp / png）
```

- 下载统一入口：`go/download/`，页面只保留一个「前往网盘下载」按钮，指向 `https://pan.quark.cn/s/c5a80de3a611`；其余平台信息只做说明，不再重复下载链接。
- 所有页面 `<title>` 统一为 `MyDouyin - xxxx`。
- 页面不出现任何 GitHub 链接；反馈渠道为页脚「联系邮箱」与「投诉与版权」页。
- 需要开通的邮箱：`contact@mydouyin.com.cn`（投诉页表单与隐私政策、使用条款里使用）。如果暂时没有这个邮箱，请先开通或把这几处替换成实际邮箱。

## 404：让任意错误地址都返回 404 页面

站点已经提供 `404.html`，并且它使用根路径（`/assets/...`）引用资源，所以无论错误地址有多深，样式都能正常加载。

不同托管方式启用方式：

- **Cloudflare Pages / GitHub Pages / Vercel / Netlify**：把 `404.html` 放在站点根目录即可，平台会自动用它作为 404 页面并返回 404 状态码。
- **Nginx**：
  ```nginx
  error_page 404 /404.html;
  location = /404.html { internal; }
  ```
- **Apache**：
  ```apache
  ErrorDocument 404 /404.html
  ```
- **对象存储（阿里云 OSS / 腾讯云 COS 等）**：在「静态网站 → 错误文档」中填写 `404.html`，并保持返回状态码为 404。

## 域名与 SEO

- 全站 canonical、Open Graph、sitemap 均使用 `https://mydouyin.com.cn`。
- 若更换域名，需要同步修改：各页 `<link rel="canonical">`、`og:url`、`og:image`、`sitemap.xml`、`robots.txt`、`CNAME`。
- 提交搜索引擎时只需提交 `sitemap.xml`。

## 素材与合规

- 截图与应用图标来自上游开源仓库的 `docs/` 目录，已转为标准 PNG/webp，可直接使用。
- 站点不存放任何安装包或内容文件，下载跳转第三方网盘。
- 页面内保留了「与各平台无官方关联」的声明；如新增页面，请沿用页脚声明与投诉入口。
