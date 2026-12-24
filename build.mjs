import { build } from 'esbuild'
import { mkdir, copyFile } from 'node:fs/promises'
await mkdir('dist/assets', {recursive:true})
await build({entryPoints:['src/app.js'],bundle:true,minify:true,outfile:'dist/assets/app.js'})
await copyFile('src/index.html','dist/index.html')
