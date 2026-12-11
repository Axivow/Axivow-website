# Axivow Website

Axivow 官网源码，生产地址：[https://axivow.io](https://axivow.io)。

Axivow 是开源自托管的 AIDR（AI Detection and Response，AI 检测与响应）平台，保护 AI Agent、Skill、MCP 集成与 Prompt，把资产发现、安全检测、运行时防护、访问控制与 AI Gateway 放在同一套治理平面。本仓库只包含官网，独立于主产品仓库构建与部署；产品、Agent 与控制面源码不在其中。

## 技术栈

- React 19 + TypeScript 5.9
- Vite 7（构建目标 ES2022，输出纯静态资源）
- GSAP 3 + Motion 12（首屏与滚动动效）
- 原生 CSS 与 CSS 变量；单页锚点导航，无前端路由、无 UI 框架
- Node.js >= 22.12.0（`.nvmrc` 固定为 22）

## 项目结构

```text
.
├── public/                 # 字体、Logo、favicon、OG 图、robots、sitemap、Cloudflare _headers
├── src/
│   ├── components/         # 导航、首屏控制台、SignalRail、React Bits 动效组件
│   ├── data/site.ts        # 站点信息与全部外链
│   ├── i18n.tsx            # 语言检测、切换、上下文与页面元信息同步
│   ├── i18n.en.ts          # 英文文案词典（以中文原文为键）
│   ├── sections/           # Hero / Demo / QuickStart / Capabilities / Architecture / Footer
│   ├── styles.css          # 全站样式、深色主题与响应式
│   ├── App.tsx
│   └── main.tsx
├── index.html              # SEO、Open Graph、JSON-LD
├── vite.config.ts
└── package.json
```

## 当前状态

- 单页官网已完成：首屏、产品演示、快速开始、能力与适配、架构、页脚。
- 产品演示按真实控制台结构重建，覆盖接入端点、盘点资产、Skill 检测、敏感数据与运行时告警五步；所有数据均为虚构。
- 深色主题贯通全站；首屏 WebGL 动效、滚动入场与指针交互；适配至 320px 窄屏。
- 中英双语：按浏览器语言自动选择（含 `zh-*` 时为中文，其余为英文），导航栏可手动切换并记住选择，同时更新 `<html lang>`、标题与社交分享元信息。
- SEO：AIDR 定位、Open Graph / Twitter 元信息、SoftwareApplication 与 WebSite 结构化数据、robots 与 sitemap。
- 纯静态站点：无后端、无环境变量、无运行时 API 请求。
- 部署在 Cloudflare Workers（静态资源），生产地址 [https://axivow.io](https://axivow.io)。

## 本地开发

```bash
npm ci
npm run dev
```

开发服务器默认运行在 `http://localhost:5173`。

## 构建与预览

```bash
npm run build
npm run preview
```

`npm run build` 先执行 `tsc --noEmit` 类型检查，再由 Vite 输出到 `dist/`。仅需类型检查时运行：

```bash
npm run typecheck
```

## 部署

Cloudflare Workers（静态资源）配置，`wrangler.jsonc` 将 `dist/` 作为 assets 目录：

| 项目 | 值 |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |
| Node.js | 22（见 `.nvmrc`） |

构建依赖由 Workers Builds 按 `package-lock.json` 自动安装；`wrangler.jsonc` 中 `previews: {}` 与 `preview_urls: true` 对应新的预览构建模型。`public/_headers` 会随构建进入 `dist`，由 Workers 静态资源读取。站点不依赖环境变量或 Secret。

## 页面结构

首页按“问题 → 一条真实工作流 → 部署试用 → 控制范围 → 架构”组织：

1. **首屏**：价值主张、CTA 与 3D 倾斜控制台；主按钮进入快速开始，次按钮进入产品演示。
2. **产品演示**：五步可交互控制台示意，数据全部虚构。
3. **快速开始**：Compose 启动、端点接入、第一条策略三步，附部署命令与源码构建说明。
4. **能力与适配**：AIDR 的五类关键控制与十款 Agent 的接入方式。
5. **架构**：端点 Agent、控制面、可选 Gateway 与 Sandbox 的边界和端口。
6. **页脚**：文档、GitHub、Issues 与许可入口。

## 内容口径

官网文案与能力描述依据主仓库以下文件整理，只采用已发布或可公开说明的信息：

- `README.md`
- `docs/product/axivow-product-guide.md`
- `docs/product/product-roadmap.md`
- `docs/architecture/deployment.md`
- `frontend/config/routes.ts`（控制台信息架构）
- `frontend/config/defaultSettings.ts`（主色与布局）

约束：

- 不写规划中或未验证的能力；不确定的内容标为未知或直接省略。
- 演示界面使用虚构主机名、路径、账号与事件数据，不包含真实客户数据、凭据或内部地址。
- 主仓库真实控制台截图未直接发布，因为包含开发机主机名等非公开信息；页面中的控制台为按真实结构重建的示意。
- 品牌素材（Logo、favicon）来自主仓库 `frontend/public/`。
- 外链与站点信息集中在 `src/data/site.ts`，不要在组件中散落硬编码链接。
- 官网不硬编码 Agent 版本号，版本与制品以 GitHub 仓库实际发布为准。

产品仓库 `main` 分支目前仍落后于文档分支，`src/data/site.ts` 中的文档链接暂时指向 `phase-1-detailed-plans`；`main` 合并最新代码后改回 `main`。

## 动效与组件

React Bits 组件源码位于 `src/components/reactbits/`，样式已按本站字体、颜色与间距调整：

| 组件 | 用途 |
| --- | --- |
| `WebThreads` | 首屏 WebGL 线缆背景，离屏自动暂停 |
| `SplitText` | 首屏标题逐字入场 |
| `DecryptedText` | 首屏状态标签解密 |
| `TiltedCard` | 首屏控制台指针跟随 3D 倾斜 |
| `StarBorder` | 主操作按钮星轨描边 |
| `CountUp` | 控制台 KPI 数字滚动 |
| `AnimatedContent` | 区块滚动入场 |
| `SpotlightCard` | 能力卡片指针聚光 |
| `Iridescence` | 架构区背景 |

以上组件均尊重 `prefers-reduced-motion`。

## 维护约定

- 产品能力、端口、命令或文案变化时，同步更新官网并重新运行 `npm run build`。
- 新增或修改界面文案时，在 `src/i18n.en.ts` 补充对应英文词条；缺失词条会回退为中文。
- 修改后至少在 1440px 桌面与 390px 移动端检查布局，确认无横向溢出、无控制台错误；英文模式可通过 `?lang=en` 验证。
- 不引入环境变量、凭据、内部 API 或调试内容。
- 新外链先加到 `src/data/site.ts`，再在组件中引用。

## 相关链接

- 官网：[https://axivow.io](https://axivow.io)
- 主产品源码：[https://github.com/UzJu/Axivow](https://github.com/UzJu/Axivow)
- 产品功能说明：[axivow-product-guide.md](https://github.com/UzJu/Axivow/blob/phase-1-detailed-plans/docs/product/axivow-product-guide.md)
- 部署架构：[deployment.md](https://github.com/UzJu/Axivow/blob/phase-1-detailed-plans/docs/architecture/deployment.md)
- 问题反馈：[https://github.com/UzJu/Axivow/issues](https://github.com/UzJu/Axivow/issues)
