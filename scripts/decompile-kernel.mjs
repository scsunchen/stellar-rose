/**
 * 一次性拆解工具：把 vendor/rose-stage.js 的共享闭包按 AST 边界拆成可维护片段。
 *
 * 注意：这是“反压缩/分区”，不是重新实现。函数体与 GLSL 均来自原包；
 * 原压缩名保留，语义文件名和注释用于导航。后续可在 kernel/src 内逐步重命名。
 */
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import * as acorn from 'acorn'
import prettier from 'prettier'

const root = process.cwd()
const vendorFile = path.join(root, 'vendor/rose-stage.js')
const source = fs.readFileSync(vendorFile, 'utf8')
const ast = acorn.parse(source, { ecmaVersion: 'latest', sourceType: 'script' })
const body = ast.body[1].expression.right.body.body[0].expression.callee.body.body

const modules = [
  { file: '01-renderer.js', title: 'WebGL 渲染器（Av）', units: [{ node: 258, only: ['Av'] }] },
  { file: '02-petal.js', title: '花瓣几何、20 片装配、矿脉纹与几何合并', units: [{ node: 258, skip: ['Av'] }, { nodes: [259, 264] }] },
  { file: '03-water.js', title: '水面、倒影与水晶底座', units: [{ nodes: [265, 269] }] },
  { file: '04-stem.js', title: '花茎、叶片、萼片与花心光晕', units: [{ nodes: [270, 275] }] },
  { file: '05-galaxy.js', title: '程序化星河与星尘', units: [{ nodes: [276, 277] }] },
  { file: '06-mist.js', title: '薄雾与体积流光', units: [{ nodes: [278, 279] }] },
  { file: '07-particles.js', title: '生长粒子与花瓣流光', units: [{ nodes: [280, 281] }] },
  { file: '08-glints.js', title: '闪光颗粒与镜头光斑', units: [{ nodes: [282, 285] }] },
  { file: '09-animation.js', title: '生长曲线、开放状态与镜头轨道', units: [{ nodes: [286, 292] }] },
  { file: '10-compositor.js', title: '多通道合成、折射背板、bloom 与曝光', units: [{ nodes: [293, 294] }] },
  { file: '11-frame-api.js', title: '帧循环、截图与场景句柄', units: [{ nodes: [295, 296] }] },
  { file: '12-color-picker.js', title: '色相 / 饱和度 / 明度拾色器', units: [{ nodes: [297, 299] }] },
  { file: '13-palette.js', title: '八套配色、参数映射与本地持久化', units: [{ nodes: [300, 308] }] },
  { file: '14-atelier.js', title: '光影调色台 UI', units: [{ nodes: [309, 309] }] },
  { file: '15-interaction.js', title: '手势、绽放状态机、声音与全屏', units: [{ nodes: [310, 326] }] },
  { file: '16-public-api.js', title: 'window.$36 公共入口', units: [{ nodes: [327, 327] }] },
]

// 防止拆分时漏掉某个共享变量或函数（这类遗漏只能通过运行时才暴露）。
const covered = new Set(Array.from({ length: 258 }, (_, index) => index))
for (const mod of modules) {
  for (const unit of mod.units) {
    if (unit.node !== undefined) covered.add(unit.node)
    if (unit.nodes) {
      for (let index = unit.nodes[0]; index <= unit.nodes[1]; index++) covered.add(index)
    }
  }
}
const missing = body.map((_, index) => index).filter((index) => !covered.has(index))
if (missing.length) throw new Error(`拆分遗漏 AST 节点：${missing.join(', ')}`)

const shaderNames = {
  Nc: 'petal.vert', Rv: 'petal.frag', Uv: 'water.vert', Dc: 'water-common.frag',
  Bv: 'crystal-shadow.frag', Gv: 'stem.vert', Hv: 'stem.frag', co: 'galaxy-common.glsl',
  Yv: 'galaxy-sprite.frag', Zv: 'mist.vert', Jv: 'mist.frag', Qv: 'particle.vert',
  t0: 'sparkle.vert', i0: 'sparkle.frag', a0: 'lens.vert', n0: 'lens.frag',
  l0: 'composite-background.frag', c0: 'composite-final.frag', h0: 'fullscreen.vert',
}

const shaderFiles = []
const manifestModules = [{ file: '00-three.js', title: 'Three.js 与第三方运行库（保持原样）', nodes: [0, 257] }]

function staticShaderValue(node) {
  if (!node) return null
  if (node.type === 'Literal' && typeof node.value === 'string') return node.value
  if (node.type === 'TemplateLiteral' && node.expressions.length === 0) return node.quasis[0].value.cooked
  return null
}

function formatShader(sourceText) {
  const lines = []
  let current = ''
  let indent = 0
  let parens = 0
  const push = () => {
    const text = current.trim()
    if (text) lines.push('  '.repeat(Math.max(0, indent)) + text)
    current = ''
  }
  for (const rawLine of sourceText.replace(/\r/g, '').split('\n')) {
    if (rawLine.trim().startsWith('#')) {
      push()
      lines.push(rawLine.trim())
      continue
    }
    for (const char of rawLine) {
      if (char === '(') parens++
      if (char === ')') parens--
      if (char === '{') {
        current += char
        push()
        indent++
      } else if (char === '}') {
        push()
        indent--
        current = '}'
        push()
      } else if (char === ';') {
        current += char
        if (parens === 0) push()
        else current += ' '
      } else {
        current += char
      }
    }
    current += ' '
  }
  push()
  return lines.join('\n') + '\n'
}

function declarationCode(node, only, skip) {
  const declarations = node.declarations.filter((item) => {
    const name = item.id.name
    return (!only || only.includes(name)) && (!skip || !skip.includes(name))
  })
  return declarations.map((item) => {
    let init = item.init ? source.slice(item.init.start, item.init.end) : ''
    const name = item.id.name
    const shader = staticShaderValue(item.init)
    if (shaderNames[name] && shader !== null) {
      const base = shaderNames[name]
      const ext = base.endsWith('.glsl') ? '' : '.glsl'
      const filename = `${base}${ext}`
      const formattedShader = formatShader(shader)
      fs.writeFileSync(path.join(root, 'kernel/shaders', filename), formattedShader)
      shaderFiles.push({ symbol: name, file: `kernel/shaders/${filename}`, bytes: Buffer.byteLength(formattedShader) })
      init = `__roseShaders.${name}`
    }
    return `${node.kind} ${source.slice(item.id.start, item.id.end)}${item.init ? `=${init}` : ''};`
  }).join('\n')
}

function unitCode(unit) {
  if (unit.node !== undefined) {
    const node = body[unit.node]
    if (node.type === 'VariableDeclaration') return declarationCode(node, unit.only, unit.skip)
    return source.slice(node.start, node.end)
  }
  const [from, to] = unit.nodes
  return body.slice(from, to + 1).map((node) => {
    if (node.type === 'VariableDeclaration') return declarationCode(node)
    return source.slice(node.start, node.end)
  }).join('\n')
}

fs.mkdirSync(path.join(root, 'kernel/src'), { recursive: true })
fs.mkdirSync(path.join(root, 'kernel/shaders'), { recursive: true })

// 第三方运行库不改格式、不改名字，避免把“库代码”和“玫瑰业务代码”混在一起。
fs.writeFileSync(path.join(root, 'kernel/src/00-three.js'), source.slice(body[0].start, body[257].end))

for (const mod of modules) {
  const raw = mod.units.map(unitCode).join('\n')
  const formatted = await prettier.format(raw, { parser: 'babel', semi: false, printWidth: 100 })
  const header = `/**\n * ${mod.title}\n *\n * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。\n * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。\n */\n`
  fs.writeFileSync(path.join(root, 'kernel/src', mod.file), header + formatted)
  manifestModules.push({ file: mod.file, title: mod.title, units: mod.units })
}

const manifest = {
  original: 'vendor/rose-stage.js',
  originalSha256: crypto.createHash('sha256').update(source).digest('hex'),
  rebuilt: 'vendor/rose-stage.rebuilt.js',
  note: '按原 AST 顺序重建；GLSL 从 kernel/shaders 注入；原始 vendor 永久保留作回退。',
  shaders: shaderFiles,
  modules: manifestModules,
}
fs.writeFileSync(path.join(root, 'kernel/manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`已拆解 ${manifestModules.length} 个源码区段，提取 ${shaderFiles.length} 份 GLSL。`)
