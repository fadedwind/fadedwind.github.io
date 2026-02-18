# Fadedwind's Personal Blog

## 简介

这是我的个人博客网站，分享我的学习、爱好和日常思考。

### 技术栈
- HTML5
- CSS3 (模块化架构)
- Vanilla JavaScript

### 设计风格
- 暗黑主题
- 响应式设计
- 左侧固定导航栏

## 项目结构

```
fadedwind.github.io/
├── css/                    # 模块化CSS样式
│   ├── variables.css       # CSS变量（颜色、字体等）
│   ├── base.css           # 基础样式重置
│   ├── layout.css         # 布局（导航、header、footer）
│   ├── components.css     # 组件（按钮、卡片等）
│   ├── typography.css     # 字体和排版
│   ├── pages.css          # 页面特定样式
│   └── responsive.css     # 响应式设计
├── basepage/              # 主要页面
│   ├── Aboutme.html       # 关于我
│   ├── Myblogs.html      # 我的博客
│   ├── Myhobbies.html    # 我的爱好
│   ├── Mystudy.html      # 我的学习
│   ├── Others.html       # 其他
│   └── partials/        # 共享组件
│       ├── header.html   # 页头
│       ├── navbar.html   # 导航栏
│       └── footer.html   # 页脚
├── src/                  # 源内容
│   ├── Myblogs/          # 博客文章
│   └── Myhobbies/       # 爱好详情页
├── images/               # 图片资源
├── audios/               # 音频资源
├── fonts/                # 字体文件
├── scenery/              # 背景图片
├── files/               # 文件下载
├── Fadedwind.js         # 中英文切换功能
├── include-html.js      # HTML组件包含
├── mystyle.css          # 主样式表（导入所有模块）
├── index.html           # 首页
├── REFACTORING_SUMMARY.md  # 重构总结
├── DEVELOPMENT_LOG.md      # 开发日志
└── TODO.md              # 待办事项
```

## 主要功能

- [x] 中英文切换
- [x] 背景音乐播放
- [x] 动态背景切换
- [x] 博客列表导航
- [x] 响应式设计
- [x] 暗黑主题

## 快速开始

### 本地预览

使用任何静态文件服务器预览网站：

```bash
# 使用Python
python -m http.server 8000

# 使用Node.js (需要安装http-server)
npx http-server

# 使用PHP
php -S localhost:8000
```

然后访问：`http://localhost:8000`

### 部署

本网站托管在GitHub Pages，自动从main分支部署。

## 开发说明

### CSS架构

项目采用模块化CSS架构，所有样式通过`mystyle.css`导入：

```css
@import url('/css/variables.css');
@import url('/css/base.css');
@import url('/css/layout.css');
@import url('/css/components.css');
@import url('/css/typography.css');
@import url('/css/pages.css');
@import url('/css/responsive.css');
```

### 路径规范

所有资源使用绝对路径（以`/`开头）：

```html
<!-- 正确 -->
<link rel="stylesheet" href="/mystyle.css">
<img src="/images/miku!.jpg">

<!-- 错误（旧格式） -->
<link rel="stylesheet" href="../mystyle.css">
<img src="../images/miku!.jpg">
```

### 组件化

使用`data-include`引入共享组件：

```html
<div data-include="/basepage/partials/header.html"></div>
<div data-include="/basepage/partials/navbar.html"></div>
<div data-include="/basepage/partials/footer.html"></div>
```

### 页面特定样式

使用`data-page`属性：

```html
<html data-page="home">
<html data-page="blog">
<html data-page="about">
```

```css
[data-page="home"] .welcome-text {
    /* 特定样式 */
}
```

### 自定义背景

使用`data-background`属性：

```html
<body data-background="/scenery/bg11.jpg">
```

## 配色方案（暗黑主题）

```css
--bg-primary: #1a1a2e;      /* 主背景 */
--bg-secondary: #16213e;     /* 次背景 */
--bg-card: #0f3460;          /* 卡片背景 */
--text-primary: #e4e4e7;      /* 主文本 */
--text-secondary: #a1a1aa;    /* 次文本 */
--accent: #e94560;            /* 强调色 */
--gold: #ffd700;              /* 金色 */
--border-color: #3f3f46;      /* 边框色 */
```

## 响应式断点

- **桌面端**: > 768px - 左侧固定侧边栏
- **移动端**: <= 768px - 顶部导航栏 + 折叠菜单

## 开发文档

- [REFACTORING_SUMMARY.md](REFACTORING_SUMMARY.md) - 2026-02-18重构总结
- [DEVELOPMENT_LOG.md](DEVELOPMENT_LOG.md) - 开发日志
- [TODO.md](TODO.md) - 待办事项

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 更新日志

### v2.0 (2026-02-18)
- 🎨 实现暗黑主题设计
- 🏗️ 重构CSS为模块化架构
- 🗑️ 清理重复代码
- 📱 添加响应式设计支持
- 🔗 统一路径规范

### v1.0
- 初始版本

## 许可证

© Fadedwind - All Rights Reserved

## 联系方式

- Email: elwind297@outlook.com
- GitHub: https://github.com/fadedwind

---

**最后更新**: 2026-02-18
