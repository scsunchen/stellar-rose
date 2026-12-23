# 星河玫瑰 · STELLAR ROSE

实时渲染的水晶玫瑰礼物站。**渲染内核沿用原站 Three.js 引擎**（`vendor/rose-stage.js`），
页面结构、样式、入口逻辑全部是本工程的源码，可自由修改。

## 目录

```
index.html              主页面（结构可改）
gallery.html            礼物馆（在 public/ 下，构建时原样复制）
src/main.ts             入口：启动引擎 + 外围逻辑（工具坞接线、分享）
styles/overrides.css    产品层样式（覆盖原站 skin）
vendor/rose-stage.js    渲染内核（压缩产物，原站引擎；不提供源码）
public/assets/          贴图 / 字体 / 音频 / 封面图
```

## 开发

```bash
npm install
npm run dev     # http://127.0.0.1:5173
npm run build   # 产物在 dist/
```

## 能改什么 / 不能改什么

| | 说明 |
|---|---|
| 可改 | 页面结构、文案、配色（`styles/`）、工具坞与分享逻辑（`src/main.ts`）、新增页面、接后端 |
| 可调 | 调色台 8 款预设的名称与色值 —— 在 `vendor/rose-stage.js` 里搜 `$i("` 定位预设表做字符串级替换 |
| 不可改 | 玫瑰的几何、着色器、生长动画 —— 属于渲染内核；需要改算法就得替换 `vendor/rose-stage.js` |

## 部署

推到 `main` 后由 GitHub Actions（`.github/workflows/pages.yml`）构建并发布到 GitHub Pages。
