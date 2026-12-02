import { createRequire } from 'node:module'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
let offline = false
try { require.resolve('react-router') } catch { offline = true }
if (offline) console.warn('React Router is unavailable. Checking the offline navigation adapter.')
const args = [fileURLToPath(new URL('../node_modules/typescript/bin/tsc', import.meta.url)), '--noEmit']
if (offline) args.push('-p', 'tsconfig.offline.json')
const result = spawnSync(process.execPath, args, { stdio: 'inherit' })
process.exitCode = result.status ?? 1
