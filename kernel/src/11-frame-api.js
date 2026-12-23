/**
 * 帧循环、截图与场景句柄
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var d0 = class {
  constructor(e) {
    ;(An(this, "enabled", !1),
      An(this, "covered", !1),
      An(this, "position", null),
      (this.button = e),
      (e.onclick = () => this.t(!this.enabled)),
      document.addEventListener("visibilitychange", () => {
        document.hidden ? this.stop() : this.enabled && this.ctx.resume().catch(() => {})
      }),
      window.addEventListener("pagehide", () => this.stop()))
  }
  t(e) {
    if (
      ((this.enabled = e),
      this.button.setAttribute("aria-pressed", String(e)),
      (this.button.title = e ? "关闭声音" : "开启声音"),
      this.button.setAttribute("aria-label", this.button.title),
      !e)
    ) {
      ;(this.stop(), (this.position = null))
      return
    }
    this.cue()
    try {
      let t = this.ctx ?? (this.ctx = new AudioContext())
      ;(t.resume().catch(() => this.t(!1)),
        !this.loading &&
          !this.buffer &&
          (this.loading = fetch("assets/rose-keys.24383c1f737b.mp3", {
            mode: "same-origin",
            credentials: "omit",
          })
            .then((i) => {
              if (!i.ok) throw new Error("Missing flower audio")
              return i.arrayBuffer()
            })
            .then((i) => t.decodeAudioData(i))
            .then((i) => {
              this.buffer = i
            })
            .catch(() => this.t(!1))
            .finally(() => {
              this.loading = null
            })))
    } catch {
      this.t(!1)
    }
  }
  stop() {
    if (!this.voice) return
    let { source: e, volume: t } = this.voice,
      i = this.ctx.currentTime
    ;((this.voice = null),
      (e.onended = null),
      t.gain.cancelScheduledValues(i),
      t.gain.setTargetAtTime(0, i, 0.006),
      e.stop(i + 0.04))
  }
  cover(e) {
    ;((this.covered = e), e && this.stop())
  }
  cue() {
    ;(this.stop(), this.enabled && (this.position = 0.62))
  }
  update(e, t, i = !1, r = !0) {
    if (!this.enabled || this.position === null) return
    if (this.covered || i || document.hidden) {
      this.stop()
      return
    }
    if (
      (t != null ? (this.position = 0.62 + t) : this.voice && (this.position += e),
      !this.buffer || this.ctx.state !== "running")
    )
      return
    if (this.position >= this.buffer.duration) {
      ;(this.stop(), (this.position = null))
      return
    }
    let a = this.ctx,
      n = a.currentTime
    if (
      (this.voice && Math.abs(n - this.voice.zero - this.position) > 0.38 && this.stop(),
      !this.voice)
    ) {
      let o = a.createBufferSource(),
        l = a.createGain()
      ;((o.buffer = this.buffer),
        o.connect(l).connect(a.destination),
        l.gain.setValueAtTime(0, n),
        (this.voice = { source: o, volume: l, zero: n - this.position }),
        (o.onended = () => {
          this.voice?.source === o && ((this.voice = null), (this.position = null))
        }),
        o.start(n, this.position))
    }
    let s = r || this.position < 19.08 || this.position > 20.88
    this.voice.audible !== s &&
      ((this.voice.audible = s), this.voice.volume.gain.setTargetAtTime(s ? 1 : 0, n, 0.006))
  }
}
function p0(e, t, i, r, a, n) {
  let s,
    o,
    l,
    c = !1,
    h = !1,
    d,
    u = () => {
      ;(cancelAnimationFrame(l), (s = null), document.body.classList.add("still"), (e.hidden = !0))
    }
  e.addEventListener("webglcontextlost", (m) => {
    ;(m.preventDefault(), u())
  })
  try {
    s = n()
  } catch {
    u()
  }
  function p(m) {
    c || !s || (o(m), (h = !0), (l = requestAnimationFrame(p)))
  }
  return {
    scene: s,
    snapshot: t.snapshot,
    start(m, _, g = !1) {
      if (((o = m), (d = _), (c = g), i.cover(c), !c)) l = requestAnimationFrame(p)
      else
        try {
          m(performance.now(), !0)
        } catch {
          u()
        }
    },
    pause(m) {
      m !== c &&
        ((c = m),
        m ? cancelAnimationFrame(l) : s && (d(), (l = requestAnimationFrame(p))),
        i.cover(m))
    },
    artwork(m = !1) {
      if (!s) return null
      t.p()
      try {
        return s.artwork(r, a, m)
      } finally {
        ;(!c || !h) && (s.render(r, a), (h = !0))
      }
    },
    muted: () => !i.enabled,
  }
}
