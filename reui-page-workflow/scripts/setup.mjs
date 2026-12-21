import {readFileSync, readdirSync} from 'node:fs'
import {resolve,join} from 'node:path'
const [action, flag, dir] = process.argv.slice(2)
if(action !== 'check' || flag !== '--workspace' || !dir){
  console.error('Usage: node setup.mjs check --workspace <directory>')
  process.exit(2)
}
const root = resolve(dir)
const files = readdirSync(root)
function read(name){
  if (!files.includes(name)) return null
  const value = JSON.parse(readFileSync(join(root,name),'utf8'))
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error(name)
  return value
}
try {
  const pkg = read('package.json')
  const config = read('components.json')
  const deps = {...pkg?.dependencies,...pkg?.devDependencies}
  console.log(JSON.stringify({
    root, node:process.version, packageJson:!!pkg,
    locks:files.filter(f=>['package-lock.json','pnpm-lock.yaml','yarn.lock','bun.lock','bun.lockb'].includes(f)),
    declared:Object.keys(deps).filter(k=>['react','next','vite','tailwindcss','shadcn','@remixicon/react'].includes(k)),
    scripts:Object.keys(pkg?.scripts || {}),
    componentsJson:!!config, reuiRegistryDeclared:!!config?.registries?.['@reui'],
    cssConfigured:!!config?.tailwind?.css, aliases:Object.keys(config?.aliases || {})
  }, null, 2))
} catch {
  console.error('无法读取项目配置，请核对 package.json 和 components.json 的权限和 JSON 格式。')
  process.exitCode=1
}
