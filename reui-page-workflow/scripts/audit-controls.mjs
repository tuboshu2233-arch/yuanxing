// Read-only candidate scan. Never infer conformance from a text match.
import {readdirSync,readFileSync,lstatSync} from 'node:fs'
import {join,resolve,relative,extname} from 'node:path'
const roots=process.argv.slice(2)
if(!roots.length){console.error('Usage: node audit-controls.mjs <source-dir> [...]'); process.exit(2)}
const skip=new Set(['node_modules','dist','build','coverage','vendor','out','target'])
const rules=[
 ['原生选择或对话框',/<(?:select|dialog|datalist)\b/g],
 ['输入控件',/<(?:input|Input)\b[^>]{0,600}?\btype\s*=\s*\{?\s*["'`](?:date|datetime-local|month|week|time|checkbox|radio|file)["'`]/g],
 ['浏览器提示',/\b(?:alert|confirm|prompt)\s*\(/g],
 ['浮层组合',/<(?:SheetContent|DialogContent|DrawerContent|PopoverContent|SelectTrigger)\b|\brole=["'](?:dialog|listbox|menu)["']/g],
 ['隐藏默认关闭控件',/showCloseButton\s*=\s*\{\s*false\s*\}/g],
 ['样式复核',/(?:^|[\s,])(?:select|input|button|textarea)(?=\s*[,\{:\[])|\[data-slot\b|!important/gm]
]
let files=0,hits=0
function visit(path){
 const stat=lstatSync(path)
 if(stat.isSymbolicLink())return
 if(stat.isDirectory()){
  for(const name of readdirSync(path).sort())if(!skip.has(name)&&!name.startsWith('.'))visit(join(path,name))
  return
 }
 if(!stat.isFile()||! /\.(?:[cm]?[jt]sx?|html?|vue|svelte|astro|s?css)$/i.test(path)||/\.min\./.test(path))return
 files++
 const source=readFileSync(path,'utf8')
 for(const [label,pattern] of rules){
  if(label==='样式复核'&&!/css$/.test(extname(path)))continue
  for(const m of source.matchAll(pattern)){
   const pos=m.index+m[0].search(/\S/)
   console.log(relative(process.cwd(),path)+':'+source.slice(0,pos).split('\n').length,label)
   hits++
  }
 }
}
for(const root of roots)visit(resolve(root))
console.log('扫描文件',files,'待核对位置',hits,'（仅线索，需检查实际渲染）')
if(!files)process.exitCode=1
