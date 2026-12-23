/**
 * 色相 / 饱和度 / 明度拾色器
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Or = (e) => Math.min(1, Math.max(0, e))
function f0(e, t, i) {
  let r = (a) => {
    let n = (a + e * 6) % 6,
      s = i * (1 - t * Or(Math.min(n, 4 - n)))
    return Math.round(s * 255)
      .toString(16)
      .padStart(2, "0")
  }
  return ("#" + r(5) + r(3) + r(1)).toUpperCase()
}
function m0(e, t) {
  e.innerHTML = `
    <div class="rose-picker" role="group" aria-label="自定义颜色">
      <div class="rp-field" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="100"
           aria-label="左右调节饱和度，上下调节明度"></div>
      <div class="rp-hue" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="360"
           aria-label="色相"></div>
      <label class="rp-value">
        <input type="text" aria-label="HEX 色值" autocomplete="off" autocapitalize="characters"
               spellcheck="false" maxlength="7" enterkeyhint="done">
      </label>
    </div>`
  let i = e.firstElementChild,
    r = i.querySelector(".rp-field"),
    a = i.querySelector(".rp-hue"),
    n = i.querySelector("input"),
    s = 0,
    o = 0,
    l = 1,
    c
  function h(u) {
    let p = c
    ;((c = f0(s, o, l)),
      i.style.setProperty("--rp-color", c),
      i.style.setProperty("--rp-tone", `hsl(${360 * s} 100% 50%)`),
      i.style.setProperty("--rp-h", `${100 * s}%`),
      i.style.setProperty("--rp-s", `${100 * o}%`),
      i.style.setProperty("--rp-y", `${100 * (1 - l)}%`),
      a.setAttribute("aria-valuenow", Math.round(360 * s)),
      a.setAttribute("aria-valuetext", `${Math.round(360 * s)}°`),
      r.setAttribute("aria-valuenow", Math.round(100 * o)),
      r.setAttribute(
        "aria-valuetext",
        `饱和度 ${Math.round(100 * o)}%，明度 ${Math.round(100 * l)}%`,
      ),
      (n.value = c),
      n.removeAttribute("aria-invalid"),
      u && p !== c && t(c))
  }
  function d(u, p) {
    let m = u.trim().replace(/^#/, "").toUpperCase()
    if ((/^[0-9A-F]{3}$/.test(m) && (m = m.replace(/./g, (_) => _ + _)), !/^[0-9A-F]{6}$/.test(m)))
      return !1
    if ("#" + m !== c) {
      let [_, g, f] = m.match(/../g).map((b) => parseInt(b, 16) / 255)
      l = Math.max(_, g, f)
      let E = l - Math.min(_, g, f)
      ;((o = l ? E / l : 0),
        E &&
          (s =
            (((l === _ ? (g - f) / E : l === g ? 2 + (f - _) / E : 4 + (_ - g) / E) + 6) % 6) / 6))
    }
    return (h(p), !0)
  }
  for (let u of [r, a]) {
    let p = (m) => {
      let _ = u.getBoundingClientRect(),
        g = Or((m.clientX - _.left) / _.width)
      ;(u === r ? ((o = g), (l = Or(1 - (m.clientY - _.top) / _.height))) : (s = g), h(!0))
    }
    ;((u.onpointerdown = (m) => {
      !m.isPrimary ||
        m.button !== 0 ||
        (m.preventDefault(), u.focus({ preventScroll: !0 }), u.setPointerCapture(m.pointerId), p(m))
    }),
      (u.onpointermove = (m) => {
        u.hasPointerCapture(m.pointerId) && p(m)
      }),
      (u.onkeydown = (m) => {
        let _ = +(m.key === "ArrowRight") - +(m.key === "ArrowLeft"),
          g = +(m.key === "ArrowUp") - +(m.key === "ArrowDown")
        if (!_ && !g) return
        m.preventDefault()
        let f = m.shiftKey ? 10 : 1
        ;(u === r
          ? ((o = Or(o + (_ * f) / 100)), (l = Or(l + (g * f) / 100)))
          : (s = Or(s + ((_ + g) * f) / 360)),
          h(!0))
      }))
  }
  ;((n.onfocus = () => n.select()),
    (n.oninput = () => n.removeAttribute("aria-invalid")),
    (n.onblur = () => {
      d(n.value, !0) || h(!1)
    }),
    (n.onkeydown = (u) => {
      u.isComposing ||
        (u.key === "Escape"
          ? (u.stopPropagation(), (n.value = c), n.blur())
          : u.key === "Enter" &&
            (u.preventDefault(),
            d(n.value, !0) ? n.blur() : (n.setAttribute("aria-invalid", "true"), n.select())))
    }))
  for (let u of ["pointerdown", "pointermove", "pointerup", "click", "keydown"])
    i.addEventListener(u, (p) => {
      p.key !== "Escape" && p.stopPropagation()
    })
  return (h(!1), { set: (u) => d(u, !1) })
}
