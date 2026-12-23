/**
 * 光影调色台 UI
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
function x0(e, t, i) {
  let r = (R) => document.getElementById(R),
    a = r("atelier"),
    n = r("palette"),
    s = a.querySelector(".atelier-scroll"),
    o = matchMedia("(max-width: 800px) and (orientation: portrait)"),
    l = {},
    c = {},
    h = {},
    d = new Map(),
    u = i.viewer ? null : kc(),
    p = { ...(i.look ? kc(i.look) || _n : u || _n) },
    m = null,
    _ = null,
    g
  for (let R of pa) l[R] = { value: xn(R, p[R]) }
  function f() {
    let R = (I) => I && pa.every((J) => p[J] === I[J]),
      W = [...d.keys()].find((I) => R(I.values))
    for (let [I, J] of d) J.setAttribute("aria-pressed", String(I === W))
    ;((r("look-name").textContent = W?.name || (R(u) ? "我的配色" : "自定义")),
      (r("restore-look").hidden = !u),
      r("restore-look").setAttribute("aria-pressed", String(!!R(u))))
  }
  function E(R) {
    if (R in Fr) {
      let W = c[R]
      ;(W.style.setProperty("--tone", p[R]), (W.querySelector("code").textContent = p[R]))
    } else if (R in da) {
      let W = h[R]
      ;((W.value = p[R]),
        W.style.setProperty("--amount", p[R] + "%"),
        (W.parentElement.querySelector("output").value = p[R] + "%"),
        W.setAttribute("aria-valuetext", p[R] + "%"))
    }
  }
  function b(R, W) {
    ;((p[R] = W), m?.channels.delete(R), (l[R].value = xn(R, W)), E(R), f())
  }
  let y = document.createElement("div"),
    T = m0(y, (R) => {
      _ && b(_, R)
    })
  function A(R) {
    ;(_ && (c[_].setAttribute("aria-expanded", "false"), y.remove()),
      (_ = R === _ ? null : R),
      _ &&
        (c[R].setAttribute("aria-expanded", "true"),
        c[R].after(y),
        T.set(p[R]),
        y.scrollIntoView({ block: "nearest" })))
  }
  function v(R) {
    ;(A(null), (p = { ...R }))
    let W = new Map()
    for (let I of pa) {
      let J = l[I].value
      ;(W.set(I, { start: I in Fr ? J.clone() : J, end: xn(I, p[I]) }), E(I))
    }
    ;((m = { channels: W, time: performance.now() }), f())
  }
  for (let R of v0) {
    let W = document.createElement("button"),
      { petalTint: I, refractionTint: J, edgeTint: k } = R.swatch || R.values
    ;((W.style.cssText = `--gem:${I};--shine:${J};--rim:${k}`),
      (W.innerHTML = "<i></i>"),
      (W.title = R.name),
      W.setAttribute("aria-label", R.name),
      r("looks").append(W),
      (W.onclick = () => v(R.values)),
      d.set(R, W))
  }
  for (let [R, W] of Object.entries(Fr)) {
    let I = document.createElement("button")
    ;((I.className = "tone-row"),
      I.setAttribute("aria-expanded", "false"),
      (I.innerHTML = `<i></i><span>${W}</span><code></code><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`),
      (I.onclick = () => A(R)),
      (c[R] = I),
      r("tones").append(I),
      E(R))
  }
  for (let [R, [W]] of Object.entries(da)) {
    let I = document.createElement("div")
    ;((I.className = "level-row"),
      (I.innerHTML = `<label for="${R}">${W}</label><input type="range" min="0" max="100" id="${R}"><output for="${R}"></output>`))
    let J = (h[R] = I.querySelector("input"))
    J.oninput = () => b(R, J.valueAsNumber)
    let k = ["mistLevel", "floorLevel"].includes(R)
    ;(r(k ? "extra-levels" : "levels").append(I), E(R))
  }
  ;(f(),
    (r("environment").ontoggle = () => {
      r("environment").open && (s.scrollTop = s.scrollHeight)
    }))
  function M(R) {
    ;(clearTimeout(g),
      (r("look-message").textContent = R),
      (g = setTimeout(() => {
        r("look-message").textContent = ""
      }, 1900)))
  }
  ;((r("save-look").onclick = () => {
    try {
      ;(localStorage.setItem(zc, JSON.stringify(p)), (u = { ...p }), f(), M("配色已保存"))
    } catch {
      M("浏览器未允许本地保存")
    }
  }),
    (r("restore-look").onclick = () => {
      u && v(u)
    }),
    (r("defaults").onclick = () => v(_n)))
  let C = 0,
    B = 0,
    L = 0,
    z = 0
  function j() {
    ;((L = a.hidden || o.matches ? 0 : Math.min(0.48, (a.offsetWidth + 26) / innerWidth)),
      (z = a.hidden || !o.matches ? 0 : 0.172))
  }
  function P(R) {
    ;(R || A(null),
      (a.hidden = !R),
      n.setAttribute("aria-expanded", String(R)),
      a.parentElement.classList.toggle("grading", R),
      R ? (s.scrollTop = 0) : n.focus({ preventScroll: !0 }),
      j(),
      e())
  }
  return (
    (n.onclick = () => P(a.hidden)),
    (r("atelier-close").onclick = () => P(!1)),
    window.addEventListener("resize", j),
    window.addEventListener("keydown", (R) => {
      a.hidden || R.key !== "Escape" || (R.preventDefault(), _ ? (c[_].focus(), A(null)) : P(!1))
    }),
    {
      uniforms: l,
      snapshot: () => ({ look: { ...p }, autoCycle: !1 }),
      p() {
        m = null
        for (let R of pa) l[R].value = xn(R, p[R])
      },
      update(R, W, I) {
        if (m) {
          let k = t.matches ? 1 : Math.max(0, Math.min(1, (R - m.time) / 1200)),
            X = k * k * (3 - 2 * k)
          for (let [$, { start: ve, end: Z }] of m.channels)
            $ in Fr ? l[$].value.lerpVectors(ve, Z, X) : (l[$].value = ve + (Z - ve) * X)
          k === 1 && (m = null)
        }
        let J = t.matches ? 1 : 1 - Math.exp(-W * 11)
        ;((C += J * (L - C)),
          (B += J * (z - B)),
          (I.i = Math.abs(L - C) < 1e-4 ? L : C),
          (I.n = Math.abs(z - B) < 1e-4 ? z : B))
      },
    }
  )
}
