// Runs Vite with scripts/entropy-shim.cjs preloaded in every Node process it starts
// (Vite itself and the esbuild-wasm service). Usage: node scripts/vite.mjs [vite args]
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const shim = join(root, 'scripts', 'entropy-shim.cjs').replace(/\\/g, '/')
const vite = join(root, 'node_modules', 'vite', 'bin', 'vite.js')
const env = { ...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS || ''} --require "${shim}"`.trim() }

const child = spawn(process.execPath, [vite, ...process.argv.slice(2)], { stdio: 'inherit', env, cwd: root })
child.on('exit', (code, signal) => process.exit(signal ? 1 : code ?? 0))
for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => child.kill(s))
