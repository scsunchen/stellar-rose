# 压缩符号导航表

第一阶段保留原压缩名，避免重命名过程中引入行为差异。下表是阅读源码时的对照入口。

| 压缩符号 | 职责 | 所在文件 |
|---|---|---|
| `Av` | Three.js WebGL 渲染器 | `01-renderer.js` |
| `Nc` / `Rv` | 花瓣顶点 / 片元着色器 | `02-petal.js` → `petal.vert/frag.glsl` |
| `fn` | 7 层花瓣参数表，总数 20 片 | `02-petal.js` |
| `Oi` / `Fi` | 单片网格两个方向的细分段数 | `02-petal.js` |
| `Pv()` | 单片花瓣几何生成器，生成 `position / bud / normal / budN` | `02-petal.js` |
| `Nv()` | 按层装配 20 片花瓣，设置 `blade / petalId` | `02-petal.js` |
| `Lv()` | 固定种子 809 的 1536² 矿脉纹理生成器 | `02-petal.js` |
| `Wt` | 水面高度 / 场景装配基准 | `02-petal.js` |
| `Iv()` | 128² 程序噪声纹理 | `03-water.js` |
| `zv()` | 水晶底座与阴影几何 | `03-water.js` |
| `kv()` | 水面、倒影和底座场景组 | `03-water.js` |
| `vn()` | 给茎叶几何写入 `spine / pivot` | `04-stem.js` |
| `Ic()` | 花茎管状几何 | `04-stem.js` |
| `Uc()` | 叶片 / 萼片带状几何 | `04-stem.js` |
| `Vv()` | 花心光晕 | `04-stem.js` |
| `Wv()` | 花茎、两片叶子与萼片装配 | `04-stem.js` |
| `Kv()` | 星河与星尘场景组 | `05-galaxy.js` |
| `$v()` | 薄雾场景组 | `06-mist.js` |
| `e0()` | 生长与闪烁粒子 | `07-particles.js` |
| `r0()` | 依附花瓣和茎叶的 glint | `08-glints.js` |
| `s0()` | 镜头光斑 | `08-glints.js` |
| `Be()` | 归一化 smoothstep | `09-animation.js` |
| `Fc()` | 生长时间线 | `09-animation.js` |
| `uo()` | 由 `birth` 推出全部生长参数 | `09-animation.js` |
| `Bc()` | 生长镜头轨道 | `09-animation.js` |
| `o0()` | 离屏渲染与导出图片 | `09-animation.js` |
| `u0()` | 创建整个 Three.js 场景与多通道渲染器 | `10-compositor.js` |
| `p0()` | 帧循环、WebGL 上下文丢失处理、公开场景句柄 | `11-frame-api.js` |
| `f0()` | 色相 / 明度转十六进制颜色 | `12-color-picker.js` |
| `m0()` | 自定义拾色器 | `12-color-picker.js` |
| `zc` | 本地配色存储键 `stellar-rose.palette.v1` | `13-palette.js` |
| `Fr` | 三个颜色字段及中文名 | `13-palette.js` |
| `da` | 七个光影滑杆的范围与默认值 | `13-palette.js` |
| `$i()` | 配色预设工厂 | `13-palette.js` |
| `po` / `CR` | 星河冰蓝 / 赤焰玫瑰预设 | `13-palette.js` |
| `v0` | 调色台预设列表 | `13-palette.js` |
| `kc()` | 读取并校验保存的配色 | `13-palette.js` |
| `xn()` | UI 数值到 shader 数值的映射 | `13-palette.js` |
| `x0()` | 光影调色台完整 UI | `14-atelier.js` |
| `Qi()` | 设置绽放按钮模式与无障碍文案 | `15-interaction.js` |
| `mo()` | 重新生长 | `15-interaction.js` |
| `go()` | 长按收拢 | `15-interaction.js` |
| `_o()` | 松开，决定轻触还是绽放 | `15-interaction.js` |
| `y0()` | 每帧状态推进 | `15-interaction.js` |
| `$36` | 引擎公共入口 `window.$36(config)` | `16-public-api.js` |

## 关键 uniform

| 名称 | 含义 |
|---|---|
| `open` | 花瓣开放程度，驱动 `bud → position` 插值 |
| `blade` | 花瓣层级与层内随机序号 |
| `petalId` | 花瓣身份，用于前后层拾取 |
| `birth` | 生长时间线进度 |
| `stemProgress` / `budScale` | 茎生长与花苞出现程度 |
| `capture` / `maskPass` | 背板捕获 / 花瓣 ID 通道开关 |
| `frontId` | 前层花瓣 ID 纹理 |
| `backplate` / `behindDepth` | 后层颜色与深度纹理 |
| `mineral` | 程序矿脉纹理 |
| `clipPlanes` | 相机 near/far，用于深度重建 |
| `petalTint / refractionTint / edgeTint` | 花瓣主色、折射光色、边缘光色 |
| `goldStrength / clarity` | 边缘光强度、玻璃通透度 |
| `galaxyLevel / glowLevel / exposureLevel` | 银河亮度、辉光、环境曝光 |
| `mistLevel / floorLevel` | 薄雾、水面涟漪强度 |

## GLSL 文件对照

`manifest.json` 保存了原始变量名到文件的完整映射。最常用的四份：

- `petal.vert.glsl`：花苞与展开顶点插值、呼吸、glint 顶点。
- `petal.frag.glsl`：矿脉、玻璃折射、边缘光、内部流光。
- `composite-background.frag.glsl`：背景与场景光的底层层合成。
- `composite-final.frag.glsl`：bloom、最终颜色与曝光压缩。
