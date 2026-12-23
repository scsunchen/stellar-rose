# 内核结构与渲染管线

## 1. 启动链路

```text
src/main.ts
  └─ import vendor/rose-stage.rebuilt.js
      └─ window.__mcUnits['rose-stage']()
          └─ window.$36({ viewer: false })       [16-public-api.js]
              ├─ x0(...)                        [14-atelier.js] 配色与调色台
              ├─ p0(...)                        [11-frame-api.js] 生命周期
              │   └─ u0(...)                    [10-compositor.js] 创建 Three.js 场景
              ├─ mo()                           [15-interaction.js] 成品态 / 重新生长
              └─ requestAnimationFrame(...)
                  ├─ y0(...)                    [15-interaction.js] 状态机推进
                  └─ scene.render(...)          [10-compositor.js] 每帧多通道渲染
```

外部只需要关心 `$36` 返回的 `scene / snapshot / start / pause / artwork / muted`。要改视觉算法，从对应模块进入，不再从压缩包全文猜测。

## 2. 场景组成

| 场景内容 | 源码 | 说明 |
|---|---|---|
| 玫瑰花瓣 | `02-petal.js` + `petal.*.glsl` | 7 层 20 片，共用一套网格生成逻辑；每片有独立 `blade` 与 `petalId` |
| 花茎、叶片、萼片 | `04-stem.js` + `stem.*.glsl` | 曲线生成、叶片带状网格与花心光晕 |
| 水面与水晶底座 | `03-water.js` + `water-*.glsl` | 涟漪、倒影、底座折射、程序噪声 |
| 星河 | `05-galaxy.js` + `galaxy-*.glsl` | 程序银河、星尘、轨道与闪烁 |
| 薄雾 | `06-mist.js` + `mist.*.glsl` | 实例化雾层 |
| 生长粒子 | `07-particles.js` + `particle.vert.glsl` | 花瓣与茎叶上的流动光点 |
| 闪光与镜头光斑 | `08-glints.js` + `sparkle/lens` | glint 与镜头光斑 |
| 生长与镜头 | `09-animation.js` | `birth` 时间线、开放量、镜头关键帧 |
| 最终画面 | `10-compositor.js` + `composite-*.glsl` | 折射、深度、背板、bloom、曝光与合成 |

## 3. 每帧的四个绘制阶段

`10-compositor.js` 的 `u0()` 返回场景渲染器，核心顺序如下：

1. **花瓣 ID pass**：开启 `maskPass`，将花瓣层渲染到 `E`，产出 `frontId`，用于区分前后花瓣。
2. **背板 capture pass**：在 `capture=true` 下渲染到 `f`，得到后层颜色与深度。
3. **正式玫瑰 pass**：把 `f.texture` 设为 `backplate`、`f.depthTexture` 设为 `behindDepth`，关闭 capture 后渲染到 `b`，完成前后花瓣折射。
4. **最终合成**：全屏 quad 使用 `c0`（`composite-final.frag.glsl`）合成背景、玫瑰、辉光与曝光，输出到屏幕或离屏目标。

这解释了为什么只抓花瓣几何和 GLSL 仍然复刻不好：最终颜色依赖前三个阶段产生的真实纹理，而不是花瓣材质单独决定。

## 4. 两套动画状态

- **生长时间线**：`09-animation.js` 的 `Fc()` 与 `uo()` 根据 `birth` 计算 `stemProgress / budScale / open / charge / ignite / gather / peak`。
- **交互状态机**：`15-interaction.js` 在 `idle / growing / hold / playing / returning` 之间切换，控制轻触重新生长、长按收拢、松开绽放与星尘回落。

`open` 不是简单的一张展开网格：顶点着色器根据它在 `bud` 与 `position` 两套顶点之间插值，同时叠加呼吸和花瓣层级差异。

## 5. 配色数据流

```text
13-palette.js: v0 预设 / localStorage
  → kc() 校验
  → xn() 把 0..100 的 UI 值映射到 shader 实际范围
  → 14-atelier.js 生成色板、取色器与滑杆
  → uniforms
  → 花瓣、星河、水面、薄雾、最终合成同时消费
```

新增配色通常只需修改 `13-palette.js` 的 `v0`。新增滑杆则还要同步 `da`、默认参数、目标 shader uniform 与合成逻辑。

## 6. 修改边界

- 改配色：`13-palette.js`
- 改花瓣形态：`02-petal.js` 与 `shaders/petal.vert.glsl`
- 改花瓣材质：`shaders/petal.frag.glsl`
- 改曝光、辉光：`10-compositor.js` 与 `shaders/composite-final.frag.glsl`
- 改手势或动画节奏：`15-interaction.js`、`09-animation.js`
- 改产品层按钮、分享和页面文案：仍在外层 `src/main.ts / index.html / styles/`

每次修改后必须重新构建并实际截图验证，尤其要检查首屏成品态、调色台和长按绽放，不能只看语法检查通过。
