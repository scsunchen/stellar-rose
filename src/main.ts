/**
 * 星河玫瑰 · 入口
 * ------------------------------------------------------------
 * 渲染内核：由 kernel/src + kernel/shaders 重建（vendor/rose-stage.rebuilt.js）。
 * 它把自身注册到 window.__mcUnits['rose-stage']，执行后暴露 window.$36(cfg) 创建舞台。
 *
 * 想改「渲染算法」→ 改 kernel/src 与 kernel/shaders，再执行 npm run kernel:build。
 * 想改「产品层」→ 改 index.html / styles/ / 本文件即可。
 * 原始压缩包 vendor/rose-stage.js 保留作回退，不参与默认构建。
 */
import '../vendor/rose-stage.rebuilt.js'

type Engine = {
  scene: unknown
  snapshot: (w?: number, h?: number, type?: string) => string
  start: (...a: unknown[]) => void
  pause: (v: boolean) => void
  artwork: (...a: unknown[]) => unknown
  muted: (v: boolean) => void
}

const units = (window as any).__mcUnits as Record<string, () => void>

function boot(): void {
  // 1) 执行引擎单元（它内部会读取 DOM 骨架：canvas#sky、#bloom、#atelier 等）
  units['rose-stage']()

  // 2) 创建舞台。viewer=false 表示这是「送礼人的制作页」，不是「收礼人的观看页」
  const engine = (window as any).$36({ viewer: false }) as Engine | undefined
  ;(window as any).roseEngine = engine

  // 3) 外围产品逻辑（这里放你自己的东西：埋点、分享、换肤、登录……）
  //    注意：不要在这里触发 #bloom 的轻触。原站进入即是「花苞已长好」的成品态，
  //    轻触花心 = 重新生长，会把初始花苞清空，首屏就只剩水面。
  wireEntry()
}

 /**
 * 入口按钮：礼物馆 / 轻触拆信 / 分享
 * 调色台沿用引擎自带的 #palette，这里只把礼物馆与拆信接上。
 */
function wireEntry(): void {
  // 常驻「调色 / 音效」按钮：引擎自带的 header nav 被皮肤隐藏，这里用独立按钮转发点击
  const tone = document.querySelector<HTMLButtonElement>('#toneEntry')
  tone?.addEventListener('click', () => {
    document.querySelector<HTMLElement>('#palette')?.click()
  })

  const sound = document.querySelector<HTMLButtonElement>('#soundEntry')
  sound?.addEventListener('click', () => {
    document.querySelector<HTMLElement>('#audio')?.click()
    const on = sound.getAttribute('aria-pressed') !== 'true'
    sound.setAttribute('aria-pressed', String(on))
    sound.setAttribute('aria-label', on ? '关闭声音' : '开启声音')
  })

  const full = document.querySelector<HTMLButtonElement>('#fullEntry')
  const syncFull = () => {
    const on = !!document.fullscreenElement
    full?.setAttribute('aria-pressed', String(on))
    full?.setAttribute('aria-label', on ? '退出全屏' : '全屏')
  }
  full?.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      // 部分环境（如被嵌在 iframe 里）不允许全屏，静默降级
    }
    syncFull()
  })
  document.addEventListener('fullscreenchange', syncFull)

  const share = document.querySelector<HTMLButtonElement>('#shareEntry')
  share?.addEventListener('click', async () => {
    const label = share.textContent?.trim() || '分享'
    try {
      await navigator.clipboard.writeText(location.href)
      share.textContent = '链接已复制'
    } catch {
      share.textContent = '复制失败'
    }
    setTimeout(() => { share.textContent = label }, 1800)
  })

  const letter = document.querySelector<HTMLButtonElement>('#letterOpen')
  letter?.addEventListener('click', () => {
    const notice = document.querySelector<HTMLParagraphElement>('#notice')
    if (!notice) return
    notice.hidden = false
    notice.textContent = '写一封短信，收礼的人拆开花苞就能看到 —— 这一步留给你自己接。'
    setTimeout(() => { notice.hidden = true }, 3600)
  })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot)
} else {
  boot()
}
