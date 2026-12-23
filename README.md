# 星河玫瑰 · STELLAR ROSE

实时渲染的水晶玫瑰礼物站。页面结构、样式、入口逻辑，以及**拆解后的 Three.js 内核、GLSL、配色与动画源码**都在本工程中。

## 快速开始

```bash
npm install
npm run dev      # 先重建内核，再启动 http://127.0.0.1:5173
npm run build    # 内核重建 + 校验 + 站点构建，产物在 dist/
```

## 目录

```text
index.html                 主页面结构
src/main.ts                入口：启动引擎、调色/音效/全屏、分享
styles/overrides.css       产品层样式
public/gallery.html        礼物馆（当前仅展示已实现的花型）
public/assets/             字体、音频与静态素材

kernel/src/                17 个按职责拆分的共享闭包源码区段
kernel/shaders/            17 份独立 GLSL
kernel/docs/               渲染管线与压缩符号导航
kernel/manifest.json        重建顺序、GLSL 映射、原包校验值
scripts/build-kernel.mjs    从上述源码重建可运行内核
scripts/verify-kernel.mjs   静态回归检查
vendor/rose-stage.rebuilt.js 自动生成的默认运行内核（不要手改）
vendor/rose-stage.js        原始压缩内核，仅作回退
```

## 常见修改

| 需求 | 修改位置 |
|---|---|
| 文案、按钮、分享、页面结构 | `index.html`、`src/main.ts`、`styles/overrides.css` |
| 八套预设的名称与色值 | `kernel/src/13-palette.js` |
| 调色台交互 | `kernel/src/14-atelier.js`、`12-color-picker.js` |
| 花瓣几何与 20 片装配 | `kernel/src/02-petal.js` |
| 花瓣开放和表面材质 | `kernel/shaders/petal.vert.glsl`、`petal.frag.glsl` |
| 水面、星河、薄雾、粒子 | `kernel/src/03-water.js` 至 `08-glints.js` 及对应 GLSL |
| 生长时间线与镜头 | `kernel/src/09-animation.js` |
| 折射、背板、bloom、曝光 | `kernel/src/10-compositor.js`、`kernel/shaders/composite-*.glsl` |
| 长按绽放、轻触重新生长 | `kernel/src/15-interaction.js` |

`kernel/src` 是共享闭包片段，不是独立 ESM；按 `manifest.json` 顺序重建。详见 `kernel/README.md` 和 `kernel/docs/architecture.md`。

## 回退与验证

- `npm run kernel:build`：重建内核并做语法检查。
- `npm run kernel:check`：检查生成物、公共入口和 GLSL 清单。
- 原始压缩包仍保留；出现问题时可将 `src/main.ts` 的 import 临时切回 `vendor/rose-stage.js`。
- 每次修改视觉代码后，都要实际渲染验证首屏、调色台、长按绽放与全屏，不能只看构建成功。

## 部署

推送到 `main` 后，GitHub Actions 会构建并发布到 GitHub Pages；`render-check.yml` 可在线上重新截图检查首页、调色台和礼物馆。
