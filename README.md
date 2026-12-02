# 涛鑫自动化官网

深圳市涛鑫自动化科技有限公司（Shenzhen Taoxin Automation Technology Co., Ltd.）官方网站，面向全球客户提供工业自动化元器件供应服务。

## 项目简介

纯静态企业官网，无任何构建工具和框架依赖，浏览器直接打开即可运行。

主要产品线：PLC 模块、变频器、传感器、接触器、电机及五金配件。

## 页面结构

| 页面 | 说明 |
|------|------|
| `index.html` | 首页 — 公司概览与核心优势 |
| `products.html` | 产品中心 — 产品分类与展示 |
| `about.html` | 关于我们 — 公司介绍 |
| `contact.html` | 联系我们 — 询价与联系方式 |

## 目录结构

```
.
├── index.html          # 首页
├── products.html       # 产品页
├── about.html          # 关于我们
├── contact.html        # 联系页
└── assets/
    ├── css/style.css   # 全站样式
    ├── js/main.js      # 交互脚本
    └── img/            # Logo、产品图等静态资源
```

## 本地预览

用浏览器直接打开 `index.html`，或启动任意静态服务器：

```bash
python3 -m http.server 8000
```

然后访问 http://localhost:8000

## 技术栈

- HTML5
- CSS3
- 原生 JavaScript
- Google Fonts（Inter）
