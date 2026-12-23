/**
 * 星河玫瑰 · 入口
 * ------------------------------------------------------------
 * 渲染内核：vendor/rose-stage.js（原站 Three.js 引擎单元，压缩产物）
 * 它把自身注册到 window.__mcUnits['rose-stage']，执行后暴露 window.$36(cfg) 创建舞台。
 *
 * 想改「渲染算法」→ 需要替换这个 vendor 文件（自研版见 ../rose2/proj）。
 * 想改「产品层」→ 改 index.html / styles/ / 本文件即可。
 */
import '../vendor/rose-stage.js'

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

  // 3) 首次进入自动起花：等价于用户轻触一次花心按钮（引擎内部据此进入 growing）
  autoBloom()

  // 4) 外围产品逻辑（这里放你自己的东西：埋点、分享、换肤、登录……）
  wireDock()
  wireCopyLink()
}

/** 首发自动起花（一次 120ms 的轻触） */
function autoBloom(): void {
  const bloom = document.querySelector<HTMLButtonElement>('#bloom')
  if (!bloom) return
  const opt = { bubbles: true, pointerId: 1, button: 0, isPrimary: true, pointerType: 'touch' } as PointerEventInit
  bloom.dispatchEvent(new PointerEvent('pointerdown', opt))
  window.setTimeout(() => bloom.dispatchEvent(new PointerEvent('pointerup', opt)), 120)
}

/** 工具栏接线：把自定义按钮代理到引擎自己的控件，避免重复实现 */
function wireDock(): void {
  const map: Record<string, string> = {
    palette: '#palette',
    audio: '#audio',
    reset: '#reset',
    fullscreen: '#screen',
  }
  document.querySelectorAll<HTMLButtonElement>('#controls .ctrl-btn').forEach((btn) => {
    const act = btn.dataset.act || ''
    if (act === 'copy') return
    const sel = map[act]
    if (!sel) return
    btn.addEventListener('click', () => document.querySelector<HTMLElement>(sel)?.click())
  })
}

/** 底部「复制链接」：把当前配色带进 URL，方便分享 */
function wireCopyLink(): void {
  const btn = document.querySelector<HTMLButtonElement>('#controls .ctrl-btn[data-act="copy"]')
  if (!btn) return
  btn.addEventListener('click', async () => {
    const label = btn.textContent?.trim() || ''
    try {
      await navigator.clipboard.writeText(location.href)
      btn.textContent = '已复制'
    } catch {
      btn.textContent = '复制失败'
    }
    setTimeout(() => { btn.textContent = label }, 1600)
  })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot)
} else {
  boot()
}
