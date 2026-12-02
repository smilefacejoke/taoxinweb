# 涛鑫自动化官网（taoxintech.win）

深圳涛鑫自动化有限公司（Shenzhen Taoxin Automation Technology Co., Ltd.）官方网站，面向全球客户提供工业自动化元器件供应、工厂定制与 OEM/ODM 服务。

**线上地址：** https://taoxintech.win （备用 https://www.taoxintech.win）

## 功能特性

- **中英双语**：默认英文，右上角按钮一键切换中文，偏好保存在浏览器本地
- **产品中心**：18 款产品、4 大分类（PLC 与控制 / 传感器 / 电力 / 电机驱动）可筛选
- **公司展示**：公司介绍、真实经营数据（评分、准时发货率等）、合作流程
- **定制服务**：工厂深度合作、非标定制、OEM/ODM 贴牌生产板块
- **询盘表单**：提交后唤起邮件客户端，发往 `sales@taoxintech.win`
- **阿里店铺入口**：页头品牌区第三行直达阿里巴巴国际站
- **响应式布局**：适配桌面、平板和手机
- **SEO 基础**：favicon、robots.txt、sitemap.xml、Google 站点验证

## 页面结构

| 页面 | 说明 |
|------|------|
| `index.html` | 首页 — 优势、产品分类、热销、OEM 定制、合作流程 |
| `products.html` | 产品中心 — 分类筛选与产品展示 |
| `about.html` | 关于我们 — 公司介绍、业务范围、市场与品牌 |
| `contact.html` | 联系我们 — 联系方式与询价表单 |

## 目录结构

```
.
├── index.html              # 首页
├── products.html           # 产品中心
├── about.html              # 关于我们
├── contact.html            # 联系我们
├── robots.txt              # 搜索引擎抓取规则
├── sitemap.xml             # 站点地图
└── assets/
    ├── css/style.css       # 全站样式（工业科技风）
    ├── js/
    │   ├── main.js         # 导航、筛选、询盘表单
    │   └── i18n.js         # 中英翻译字典与切换引擎
    └── img/                # Logo、favicon、产品图
```

## 本地预览

```bash
python3 -m http.server 8000
```

然后访问 http://localhost:8000

## 如何修改内容

- **改英文文案**：直接编辑对应 HTML 文件中的文字
- **改中文翻译**：编辑 `assets/js/i18n.js` 的 `ZH` 字典——**以英文原句为 key**，中文为 value；HTML 里改了英文句子后，记得同步更新字典里的 key，否则中文会漏翻
- **换产品/图片**：图片放 `assets/img/products/`，产品卡片在 `products.html`（首页精选在 `index.html`）
- **联系信息**：四个页面的页脚 + `contact.html` 联系卡片 + `assets/js/main.js` 表单收件人

## 部署

站点部署在 **Cloudflare Pages**，关联本仓库（`smilefacejoke/taoxinweb`）：

```bash
git push origin main
```

推送后约 1 分钟自动发布到 https://taoxintech.win ，无需构建步骤。

| 项目 | 说明 |
|------|------|
| 域名 | `taoxintech.win`（Cloudflare Registrar） |
| 托管 | Cloudflare Pages（静态托管 + HTTPS） |
| 企业邮箱 | `sales@taoxintech.win`（Cloudflare Email Routing 转发至私人邮箱） |
| 搜索收录 | Google Search Console（sitemap 已提交） |

## 技术栈

- HTML5 / CSS3 / 原生 JavaScript（无框架、无构建）
- Google Fonts（Inter）
- 翻译采用 DOM 文本节点匹配 + 字典替换，页面即英文源文件
