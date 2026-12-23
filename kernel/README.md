# 星河玫瑰内核源码层

这里是从 `vendor/rose-stage.js` 拆出的**可维护源码**，不是另一套近似实现。默认站点运行的是由这些源文件重建出的 `vendor/rose-stage.rebuilt.js`；原始压缩包仅作回退。

## 日常修改

```bash
# 修改 kernel/src/*.js 或 kernel/shaders/*.glsl 后：
npm run kernel:build   # 重建 + 语法检查
npm run kernel:check   # 校验生成物、关键结构与 GLSL 清单
npm run build          # 上面两步 + 站点构建
```

`kernel/src` 中的文件不是独立 ESM：它们原本共享一个闭包，构建脚本会按 `manifest.json` 的顺序拼回同一作用域。因此可以跨文件引用 `Nv`、`u0` 等符号，但不要给这些文件随意加 `import` / `export`。

## 目录

- `src/00-three.js`：Three.js 与第三方运行库，保持原样，不在这里做业务修改。
- `src/01-renderer.js`：WebGL 渲染器。
- `src/02-petal.js`：花瓣几何、7 层共 20 片装配、矿脉纹理。
- `src/03-water.js` 至 `src/08-glints.js`：水面、茎叶、星河、薄雾、粒子与闪光。
- `src/09-animation.js`：生长时间线、开放状态与镜头轨道。
- `src/10-compositor.js`：折射背板、花瓣 ID、深度、多通道合成。
- `src/11-frame-api.js`：帧循环与场景句柄。
- `src/12-color-picker.js`：自定义拾色器。
- `src/13-palette.js`：八套预设、参数范围、本地持久化。
- `src/14-atelier.js`：调色台 UI。
- `src/15-interaction.js`：手势、绽放状态机、音效与全屏。
- `src/16-public-api.js`：`window.$36` 公共入口。
- `shaders/`：17 份独立 GLSL；构建时按原名注入，不依赖运行时额外请求。

更完整的导航见 `docs/architecture.md` 与 `docs/symbol-map.md`。

## 回退

如果某次内核修改出现问题，把 `src/main.ts` 的：

```js
import '../vendor/rose-stage.rebuilt.js'
```

临时改回：

```js
import '../vendor/rose-stage.js'
```

即可使用原始压缩内核。修好后再切回重建版。不要修改 `vendor/rose-stage.rebuilt.js`，它会在下次构建时被覆盖。

## 重新提取（一般不需要）

```bash
npm run kernel:extract
```

该命令会从原始 vendor 重新生成 `kernel/src`、`kernel/shaders` 和 `manifest.json`，**会覆盖这些目录里的手工修改**。只有原始 vendor 被替换、需要重新反压缩时才使用。
