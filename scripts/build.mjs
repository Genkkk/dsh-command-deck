// Bundles src/client into the browser module format DSH's client loader expects:
// window.__ModuleLoader__.load({ id, factory(require) { ... return module.exports } })
import { build, context } from 'esbuild'
import { readFile, stat } from 'node:fs/promises'

const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
const watch = process.argv.includes('--watch')

const options = {
  entryPoints: ['src/client/index.jsx'],
  outfile: 'dist/client.js',
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: ['es2022'],
  jsx: 'transform',
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  loader: { '.css': 'text' },
  external: ['react', 'react-dom'],
  minify: !watch,
  legalComments: 'none',
  charset: 'utf8',
  banner: {
    js: `window.__ModuleLoader__.load({id:${JSON.stringify(pkg.name)},factory:(require)=>{const module={exports:{}};const exports=module.exports;`,
  },
  footer: { js: 'return module.exports}})' },
  logLevel: 'info',
}

if (watch) {
  const ctx = await context(options)
  await ctx.watch()
} else if (process.argv.includes('--check')) {
  // Fails when the committed dist/client.js does not match a fresh build of src/.
  const result = await build({ ...options, write: false, logLevel: 'warning' })
  const fresh = result.outputFiles[0].text
  const committed = await readFile(options.outfile, 'utf8').catch(() => '')
  if (fresh !== committed) {
    console.error('dist/client.js is stale; run `npm run build` and commit the result.')
    process.exit(1)
  }
  console.log('dist/client.js is up to date')
} else {
  await build(options)
  const { size } = await stat('dist/client.js')
  console.log(`dist/client.js ${(size / 1024).toFixed(1)} KiB`)
}
