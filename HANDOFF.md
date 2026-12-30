# 作品集维护交接

## 当前基线
- 2026-12-30，内容基线 `fdc817d13c87197b643e727dd5285fde8ea3a07a`（首页 #我的球星通道 与 #点单即Prompt）。
- 本次仅拆分工程资源，保留原有布局、交互、文案与全部 38 张 WebP 原始字节。历史交付文件及早期概念图未改。
- 咖啡项目「一人点一杯，把上海打包」只在商业化可能性出现，不展开；模拟帖、评论和 AI 样片必须保留模拟提示。

## 2026-12-30 拆分验收
- 原 HTML 4,719,616 字节 → 4,671 字节；CSS 28,880 字节；16 个独立 JS 模块（最大 17,246 字节），38 张图片逐一与原始 WebP 字节一致。
- 320/390/900/1440 宽度完整回归通过，共 3,790 项断言；1280/390 咖啡旅程各 32 项断言通过。
- 390/1440 共 32 个入口规范化 DOM 完全一致；20 张截图逐像素一致，另 12 张仅抗锯齿微差（最多 0.038% 像素、通道差值 ≤4/255）。
- 当前目录可直接打开 index.html；图片及样式无外部请求；原单文件副本仍保留。未涉及外部网站部署。

## 从哪里改
| 内容 | 文件 |
| --- | --- |
| 页面壳、五个导航入口 | index.html |
| 公共及各页面视觉 CSS | assets/styles.css（按原注释查找对应页面） |
| 图片路径 | src/assets.js；图片放 assets/images/ |
| 首页活动卡及滑动、动态列表 | src/home.js |
| 球星通道详情、帖、分镜 | src/star-details.js |
| 咖啡样片与点单交互 / 详情、帖、分镜 | src/coffee.js / src/coffee-details.js |
| 市集卡 / 落地案例详情 | src/market.js / src/market-details.js |
| 如果（独立提案） | src/ideas.js |
| 消息列表、五个工作项目、详情 | src/messages.js / src/messages-details.js |
| 我的、账号切换、简历与笔记 | src/profile.js / src/profile-details.js |
| 公共 DOM 与帖子模板、目录、路由/返回栈 | src/common.js / src/posts.js / src/directory.js / src/app.js |

保持 classic script 的载入顺序，不用 ES module/fetch，保证本地 file:// 双击可用。页面内容都在独立脚本中注册到 DETAILS，统一路由，新增项目同时检查目录和返回路径。案例事实要求保留证据边界，避免真实项目与模拟创意混淆。

## 每轮工作
1. `git status --short`、`git fetch origin main`，核对当前版本和用户未提交修改；只在干净副本改动。
2. 只读本轮需要的代码，图片用文件路径读/写；新图片压缩成 WebP，不内嵌 base64。不要打印完整 HTML、图片编码、完整 diff、大型文件内容。工具参数也不得传输整份大文件。日志仅输出必要片段、文件名/字节数/哈希和测试结果。
3. 使用本地浏览器打开 index.html，验收图像、手机与桌面、活动详情、返回路径。已有 Playwright 环境可运行下列命令；没有则先安装 Playwright 与 Chromium。可用 CHROMIUM_PATH 指定已有浏览器路径。
4. `git diff --stat` 和 `git diff --check`，本地提交。经授权再执行正常非强制 push；确认远端 SHA 与本地一致。不重复同步或重新生成图片。

```sh
node tests/structure.cjs
node tests/regression.cjs 320
node tests/regression.cjs 390
node tests/regression.cjs 900
node tests/regression.cjs 1440
node tests/journey.cjs
```

原版仍在本地时，可另行运行 `node tests/visual-compare.cjs /path/to/original/index.html`（需 pngjs）。以规范化 DOM 和双端截图对比，允许不超过 0.1% 像素且各通道差值不超过 4 的 Chromium 抗锯齿微差。新增素材或项目时同步更新必要的回归测试预期。

后续更新交接时只记录本轮决定、涉及文件、验证状态和 Git commit，不复制完整聊天历史。
