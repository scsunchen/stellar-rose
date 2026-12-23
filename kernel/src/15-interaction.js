/**
 * 手势、绽放状态机、声音与全屏
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Br = (e) => document.getElementById(e)
var Qt = Br("sky")
var oi = Br("bloom")
var S0 = Br("audio")
var fo = Br("screen")
var Sn = new d0(S0)
var M0 = Br("atelier")
var fa = matchMedia("(prefers-reduced-motion: reduce)")
var ei = (e, t = 0, i = 1) => Math.max(t, Math.min(e, i))
var De = {
  open: 0.485,
  peak: 0,
  charge: 0,
  time: 0,
  phase: 0,
  light: 1,
  birth: 6.5,
  stemProgress: 1,
  budScale: 1,
  dissolve: 0,
  pulse: 0,
  gather: 0,
  inflow: 0,
  sweep: 0,
  e: 0,
  ignite: 0,
  release: 0,
}
var ma = { yaw: 0, pitch: 0, zoom: 1, mx: 0, my: 0, hover: 0, orbit: 0 }
var yi = { ...ma }
var pt = { ...ma }
var it = "idle"
var Xt = 0
var Ei = 10
var Gc
var li = null
var ga = !1
var va = !1
var Hc = 500
var Mn = 0.46
var Vc = 6.4
var Wc = 12
var bi = new Map()
var _a = !1
var yn = 0
function xa() {
  ;(clearTimeout(Gc),
    Qt.parentNode.classList.remove("quiet"),
    !(!document.fullscreenElement || !M0.hidden || it === "hold" || fa.matches) &&
      (Gc = setTimeout(() => {
        !bi.size &&
          !document.querySelector("button:focus-visible") &&
          Qt.parentNode.classList.add("quiet")
      }, 3100)))
}
function Qi(e) {
  it = e
  let t = e === "hold" ? "松开绽放" : e === "returning" ? "星尘回落" : "重新生长"
  ;((oi.dataset.mode = e), oi.setAttribute("aria-label", t), xa())
}
function mo(e = 0) {
  ;(Sn.cue(),
    (Xt = 0),
    (Ei = e),
    (De.dissolve = 0),
    Object.assign(pt, ma),
    Object.assign(yi, ma),
    (ga = !0),
    (pt.orbit = yi.orbit = 0.35),
    (De.birth = Fc(e)),
    uo(De),
    Qi("growing"))
}
function Xc() {
  if (it !== "returning") {
    if (fa.matches || De.stemProgress === 0) return mo()
    ;(Sa(), (Xt = 0), Qi("returning"))
  }
}
function Sa() {
  ga && ((ga = !1), (pt.orbit = yi.orbit))
}
function go() {
  if (it === "growing" && De.birth < 3.83) {
    va = !0
    return
  }
  if (it === "growing" || it === "playing") {
    let e = ei((0.485 - De.open) / 0.45999999999999996)
    ;((De.charge = 0.5 - Math.sin(Math.asin(1 - 2 * e) / 3)),
      (De.gather = De.peak = De.ignite = 0),
      (De.release = De.sweep = 1))
  }
  it !== "returning" && Qi("hold")
}
function vo(e, t, i) {
  li || it === "returning" || (li = { id: e, stamp: t, restart: i, timer: setTimeout(go, Hc) })
}
function Ma() {
  ;(li && clearTimeout(li.timer), (li = null), (va = !1), it === "hold" && Qi("idle"))
}
function _o(e, t) {
  if (!li || li.id !== e) return
  let i = li
  if ((clearTimeout(i.timer), (li = null), (va = !1), t - i.stamp < Hc)) {
    i.restart ? Xc() : it === "hold" && Qi("idle")
    return
  }
  De.birth < 3.83 || (it !== "hold" && go(), (Xt = De.charge * Mn), Sn.cue(), Qi("playing"))
}
function y0(e) {
  let t = fa.matches ? 0.09 : 1
  if (((De.time += e * t), it === "returning")) {
    if (((Xt += e), (De.phase += e * t), (De.dissolve = ei(Xt / 1.2)), Xt < 1.2)) {
      oi.style.setProperty("--progress", De.dissolve)
      return
    }
    ;(mo(Xt - 1.2), (e = 0))
  }
  if (
    ((De.e += e * t),
    Ei < 10 &&
      ((Ei = Math.min(10, Ei + e)),
      (De.birth = Fc(Ei)),
      ga &&
        ((pt.orbit = yi.orbit = 0.35 * (1 - Be(0.12, 5.81, De.birth))), Ei === 10 && (ga = !1))),
    it === "growing")
  )
    (uo(De), va && De.birth >= 3.83 ? ((va = !1), go()) : Ei === 10 && Qi("idle"))
  else if (it === "playing") {
    Xt += e
    let r = Xt - Mn,
      a = ei(Xt / Mn)
    De.charge = a * (1 - Be(0, 3, r))
    let n = Be(0, 1, a) * (1 - ei(r / Vc)) ** 1.65
    De.open = 0.485 - (0.485 - 0.025) * n
    let s = r - Vc
    ;((De.ignite = Be(0, 1.17, r) * (1 - Be(2.34, 5.85, r))),
      (De.peak = Be(-1.45, 0, s) * (1 - Be(0.18, 2.8, s))),
      (De.pulse = ei((s + 0.34) / 3.07)),
      (De.gather = Be(-3.9, -2.2, s) * (1 - Be(-0.65, 0.02, s))),
      (De.inflow = Be(-3.9, -0.22, s)),
      (De.sweep = Be(0.08, 2.66, s)),
      (De.release = ei((s + 0.16) / 4.19)),
      r >= 0 && s < 2.8 && (De.e = 0),
      Xt >= Wc && Qi("idle"))
  } else
    ((De.charge = ei(De.charge + e * (it === "hold" ? 1 : -1.4))),
      (De.open = 0.485 - (0.485 - 0.025) * Be(0, 1, De.charge)),
      (Xt = De.charge * Mn))
  ;((De.phase += e * t * (1 + De.peak * 3.22 + De.charge * 0.52)),
    (De.light = 1 - 0.31 * De.charge))
  let i = it === "growing" ? Ei / 10 : it === "hold" ? De.charge : Xt / Wc
  oi.style.setProperty("--progress", 1 - ei(i))
}
function jc() {
  let [e, t] = bi.values()
  return Math.hypot(e.x - t.x, e.y - t.y)
}
function qc(e) {
  ;((pt.mx = (2 * e.clientX) / innerWidth - 1),
    (pt.my = 1 - (2 * e.clientY) / innerHeight),
    (pt.hover = 1))
}
;((Qt.onpointerdown = (e) => {
  e.button === 0 &&
    (Qt.setPointerCapture(e.pointerId),
    bi.set(e.pointerId, { x: e.clientX, y: e.clientY }),
    qc(e),
    (_a = bi.size > 1),
    _a ? (Sa(), Ma(), (yn = jc())) : it === "idle" && vo(e.pointerId, e.timeStamp, !1))
}),
  (Qt.onpointermove = (e) => {
    qc(e)
    let t = bi.get(e.pointerId)
    if (!t) return
    let i = e.clientX - t.x,
      r = e.clientY - t.y
    if (!(!_a && Math.hypot(i, r) < 8))
      if (((_a = !0), Sa(), Ma(), (t.x = e.clientX), (t.y = e.clientY), bi.size > 1)) {
        let a = jc()
        ;(yn > 0 && (pt.zoom = ei((pt.zoom * a) / yn, 0.68, 2.6)), (yn = a))
      } else ((pt.yaw += i * 0.0078), (pt.pitch = ei(pt.pitch + r * 0.0047, -0.17, 1.04)))
  }),
  (Qt.onpointerup = (e) => {
    bi.delete(e.pointerId) &&
      (_a || _o(e.pointerId, e.timeStamp), e.pointerType !== "mouse" && !bi.size && (pt.hover = 0))
  }),
  (Qt.onpointercancel = (e) => {
    ;(bi.delete(e.pointerId), Ma(), (pt.hover = 0))
  }),
  (Qt.onpointerleave = () => {
    pt.hover = 0
  }),
  Qt.addEventListener(
    "wheel",
    (e) => {
      ;(e.preventDefault(),
        Sa(),
        (pt.zoom = ei(pt.zoom * Math.exp(-e.deltaY * (e.deltaMode ? 0.039 : 0.0012)), 0.68, 2.6)))
    },
    { passive: !1 },
  ),
  (Qt.oncontextmenu = oi.oncontextmenu = (e) => e.preventDefault()),
  (oi.onpointerdown = (e) => {
    e.button === 0 &&
      e.isPrimary &&
      (oi.setPointerCapture(e.pointerId), vo(e.pointerId, e.timeStamp, !0))
  }),
  (oi.onpointerup = (e) => _o(e.pointerId, e.timeStamp)),
  (oi.onpointercancel = Ma),
  (oi.onclick = (e) => {
    e.detail === 0 && !li && Xc()
  }),
  (Br("reset").onclick = () => {
    ;(Sa(), Object.assign(pt, ma, { yaw: Math.round(yi.yaw / (2 * Math.PI)) * 2 * Math.PI }))
  }),
  window.addEventListener("keydown", (e) => {
    document.getElementById("flowerPostcard") ||
      e.code !== "Space" ||
      e.target.closest("button:not(#bloom),#atelier,input,textarea,select,dialog,#shareModal") ||
      (e.preventDefault(), e.repeat || vo("Space", e.timeStamp, !0))
  }),
  window.addEventListener("keyup", (e) => {
    e.code === "Space" && li?.id === "Space" && (e.preventDefault(), _o("Space", e.timeStamp))
  }),
  window.addEventListener("blur", () => {
    ;(Ma(), bi.clear(), (pt.hover = 0))
  }))
function E0(e, t, i) {
  ;(e.setAttribute("aria-label", i), e.setAttribute("aria-pressed", t), (e.title = i))
}
;((fo.hidden = !document.fullscreenEnabled),
  (fo.onclick = async () => {
    document.fullscreenElement
      ? await document.exitFullscreen()
      : await document.documentElement.requestFullscreen()
  }),
  document.addEventListener("fullscreenchange", () => {
    let e = !!document.fullscreenElement
    ;(E0(fo, e, e ? "退出全屏" : "全屏"), xa())
  }))
for (let e of ["pointermove", "pointerdown", "pointerup", "wheel", "focusin", "keydown"])
  document.addEventListener(e, xa, { passive: !0 })
