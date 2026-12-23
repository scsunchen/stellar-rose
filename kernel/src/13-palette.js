/**
 * 八套配色、参数映射与本地持久化
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var zc = "stellar-rose.palette.v1"
var Fr = { petalTint: "花瓣主色", refractionTint: "折射光色", edgeTint: "边缘光色" }
var da = {
  goldStrength: ["边缘光强度", 65, 0, 1.85],
  clarity: ["玻璃通透度", 80, 0, 1.25],
  galaxyLevel: ["银河亮度", 45, 0, 2],
  glowLevel: ["辉光强度", 35, 0, 2],
  exposureLevel: ["环境曝光", 40, 0.55, 1.45],
  mistLevel: ["花间薄雾", 50, 0, 2],
  floorLevel: ["水面涟漪", 50, 0, 2],
}
var g0 = Object.fromEntries(Object.entries(da).map(([e, [, t]]) => [e, t]))
function $i(e, t, i, r, a = {}) {
  return {
    name: e,
    values: { grade: 1, petalTint: t, refractionTint: i, edgeTint: r, ...g0, ...a },
  }
}
var po = $i("星河冰蓝", "#285BDA", "#57CEFF", "#FFD296", { grade: 0 })
po.swatch = { petalTint: "#178FDA", refractionTint: "#7EFAFF", edgeTint: "#CDC4FF" }
var CR = $i("赤焰玫瑰", "#CF123D", "#FF667B", "#FFBD79", {
  grade: 1,
  goldStrength: 54,
  glowLevel: 40,
  exposureLevel: 44,
  mistLevel: 58,
  floorLevel: 66,
  galaxyLevel: 62,
})
CR.swatch = { petalTint: "#CF123D", refractionTint: "#FF667B", edgeTint: "#FFBD79" }
var v0 = [
  po,
  $i("星河蓝金", "#285BDA", "#57CEFF", "#FFD296", {
    goldStrength: 75,
    galaxyLevel: 32,
    floorLevel: 34,
  }),
  $i("紫晶幻梦", "#853EE2", "#DE9FFF", "#FFB9A9", { goldStrength: 55, glowLevel: 43 }),
  $i("翡翠秘境", "#0EAD78", "#62F7DD", "#FFE3A1", { goldStrength: 58, exposureLevel: 36 }),
  $i("绯红之心", "#CF123D", "#FF667B", "#FFBD79", { goldStrength: 55, galaxyLevel: 40 }),
  $i("粉晶蔷薇", "#F36FA6", "#FFBDDC", "#FFE2CC", {
    goldStrength: 53,
    glowLevel: 32,
    exposureLevel: 37,
  }),
  $i("月光流银", "#ABC9E7", "#E4F8FF", "#BDDFFF", { glowLevel: 28, exposureLevel: 34 }),
  $i("琥珀星辰", "#EB8719", "#FFD985", "#FFF1D3", { goldStrength: 48, exposureLevel: 36 }),
]
var _n = po.values
var pa = Object.keys(_n)
var _0 = (e) =>
  new F(
    ...e
      .slice(1)
      .match(/../g)
      .map((t) => parseInt(t, 16) / 255),
  )
function kc(e) {
  try {
    let t = e ?? JSON.parse(localStorage.getItem(zc))
    return !t ||
      ![0, 1].includes(t.grade) ||
      !Object.keys(Fr).every((i) => /^#[A-F0-9]{6}$/i.test(t[i])) ||
      !Object.keys(da).every((i) => Number.isInteger(t[i]) && t[i] >= 0 && t[i] <= 100)
      ? void 0
      : Object.fromEntries(pa.map((i) => [i, t[i]]))
  } catch {
    return
  }
}
function xn(e, t) {
  if (e in Fr) return _0(t)
  if (e === "grade") return t
  let [, i, r, a] = da[e]
  return t <= i ? r + ((1 - r) * t) / i : 1 + ((a - 1) * (t - i)) / (100 - i)
}
