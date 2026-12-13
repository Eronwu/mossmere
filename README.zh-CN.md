# 苔泽城 · Mossmere（中文版）

> 原项目：[emollick/mossmere](https://github.com/emollick/mossmere) — *A living miniature rendered in 3D with Three.js*
> 中文 Fork：[Eronwu/mossmere](https://github.com/Eronwu/mossmere) · 分支 `zh-CN`

用 Three.js 渲染的程序化奇幻城镇生活模拟器。无需账号或外部服务，存档保存在浏览器本地。

## 本 Fork 做了什么

在原版基础上完成**运行时中文本地化**，不改动任何游戏逻辑模块：

| 项目 | 说明 |
|---|---|
| 方案 | 新增 DOM 拦截翻译层，只在文本进入界面时替换；模拟逻辑零改动 |
| 优势 | 保留原版 225 项测试全通过、模拟确定性、可随时同步上游 |
| 词典 | 6 个分文件：`zh-ui` / `zh-story` / `zh-world` / `zh-panels` / `zh-names` / `zh-extra`，约 3800 条词条 |
| 覆盖 | 静态文本命中率 **97.8%**；主界面、瞬间/传奇叙事、各功能面板、动态事件叙事（生物习性/船员日志/庆典/遗迹探索等）、建筑与活动名称均已中文化；浏览器实测 5 个视图中 4 个零英文残留 |
| 保留英文 | 程序化生成的姓名（如 Otis Cloudwing）由拼接生成，刻意不译以保持生成器稳定 |

## 核心文件

```
src/i18n.js          # 翻译引擎（innerHTML / textContent / setAttribute 拦截）
src/zh-ui.js         # 界面、导航、按钮、错误提示
src/zh-story.js      # 瞬间（Moments）与传奇（Sagas）标题与叙事
src/zh-world.js      # 建筑、地点、活动、经济、生态、工作、节日
src/zh-panels.js     # 各功能面板标签
src/zh-names.js      # 固定叙事人名
src/zh-extra.js      # 动态叙事文本（约 2050 条，覆盖事件/生物/船员/庆典/遗迹等模块）
src/main.js          # 顶部 import './i18n.js'（唯一改动的存在逻辑的文件）
index.html           # lang=zh-CN、标题、加载页文案
```

## 本地运行

需要 Node.js 22.12+。

```bash
npm ci
npm run dev          # 开发服务器 localhost:3000
npm test             # 225 项测试
npm run build        # 生产构建到 dist/
npm run preview -- --port 3210
npm run offline      # 生成单文件离线 HTML
```

浏览器需支持 WebGL 2 并开启硬件加速。

## 如何补充翻译

在对应 `src/zh-*.js` 的词典对象里加一行：

```js
'English phrase': '中文短语',
```

按整词匹配（长短语优先）。改完 `npm run build` 即可生效。想让某个词不翻译，不要加它即可。

## 同步上游

```bash
git fetch upstream
git merge upstream/main     # 本地化集中在新增文件，冲突概率低
```

## 许可

MIT（与原项目一致）。
