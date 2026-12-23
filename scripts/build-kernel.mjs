/**
 * 把 kernel/src 与 kernel/shaders 重建为一个可运行内核。
 * 产物只用于运行；日常修改请改 kernel/ 下的源文件，不要改 vendor 里的生成物。
 */
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import vm from 'node:vm'

const root = process.cwd()
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'kernel/manifest.json'), 'utf8'))
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8')

const shaderEntries = manifest.shaders.map(({ symbol, file }) => {
  return `${JSON.stringify(symbol)}:${JSON.stringify(read(file))}`
})
const shaderTable = `const __roseShaders=Object.freeze({${shaderEntries.join(',')}});`

const modules = manifest.modules.map(({ file }) => read(`kernel/src/${file}`))
const prefix = ';(window.__mcUnits=window.__mcUnits||{})["rose-stage"]=function(){\n(()=>{'
const suffix = '})();\n\n};\n'
const output = [
  '/* Generated from kernel/src + kernel/shaders. Do not edit directly. */',
  prefix,
  modules[0],
  shaderTable,
  ...modules.slice(1),
  suffix,
].join('\n')

// 在写文件前先做语法校验，避免把不完整源码发布出去。
new vm.Script(output, { filename: 'rose-stage.rebuilt.js' })
if (!/window\.\$36\s*=\s*function/.test(output)) throw new Error('缺少 window.$36 公共入口')
if (!output.includes('__mcUnits||{})["rose-stage"]')) throw new Error('缺少 rose-stage 单元注册')

const target = path.join(root, manifest.rebuilt)
fs.writeFileSync(target, output)
const report = {
  builtAt: new Date().toISOString(),
  originalSha256: manifest.originalSha256,
  rebuiltSha256: crypto.createHash('sha256').update(output).digest('hex'),
  bytes: Buffer.byteLength(output),
  modules: manifest.modules.length,
  shaders: manifest.shaders.length,
  syntax: 'ok',
  publicApi: 'window.$36',
}
fs.writeFileSync(path.join(root, 'kernel/build-report.json'), JSON.stringify(report, null, 2) + '\n')
console.log(`内核重建完成：${manifest.rebuilt} (${report.bytes} bytes, ${report.modules} 区段, ${report.shaders}  shaders)`)
