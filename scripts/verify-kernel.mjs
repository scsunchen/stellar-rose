import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import vm from 'node:vm'

const root = process.cwd()
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'kernel/manifest.json'), 'utf8'))
const report = JSON.parse(fs.readFileSync(path.join(root, 'kernel/build-report.json'), 'utf8'))
const output = fs.readFileSync(path.join(root, manifest.rebuilt), 'utf8')
const hash = crypto.createHash('sha256').update(output).digest('hex')
const errors = []

if (hash !== report.rebuiltSha256) errors.push('生成物与 build-report 不一致：请重新执行 npm run kernel:build')
for (const { file, bytes } of manifest.shaders) {
  const content = fs.readFileSync(path.join(root, file), 'utf8')
  if (Buffer.byteLength(content) !== bytes) errors.push(`${file} 已修改，需重新构建`)
}
try {
  new vm.Script(output)
} catch (error) {
  errors.push(`语法错误：${error.message}`)
}
const requiredPatterns = [
  ['公共入口', /window\.\$36\s*=\s*function/],
  ['矿脉纹理', /mineral\s*:\s*\{\s*value\s*:\s*Lv\(\)\s*\}/],
  ['折射背板', /backplate/],
  ['背板深度', /behindDepth/],
  ['花瓣拾取 ID', /frontId/],
]
for (const [label, pattern] of requiredPatterns) {
  if (!pattern.test(output)) errors.push(`关键结构缺失：${label}`)
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`内核静态校验通过：${report.modules} 区段 / ${report.shaders} GLSL / window.$36 完整。`)
