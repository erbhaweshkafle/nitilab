// Copies github-deploy.yml into .github/workflows/deploy.yml (runs automatically after `npm install`).
import { existsSync, mkdirSync, copyFileSync } from 'node:fs'
const dest = '.github/workflows/deploy.yml'
if (existsSync('github-deploy.yml') && !existsSync(dest)) {
  mkdirSync('.github/workflows', { recursive: true })
  copyFileSync('github-deploy.yml', dest)
  console.log('setup-pages: added .github/workflows/deploy.yml')
}
