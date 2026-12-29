// Fabrique les audios des dictées, dans public/dictees/. À relancer après toute
// modification d'un texte (server/dictations/content.ts) ou de la diction (speech.ts).
//
//   PYTHON=<python avec piper-tts> VOIX=<fichier .onnx> node scripts/dictees-audio.mjs [id…]
//
// Sans identifiant, tout est refait ; avec, seulement ces dictées.
// La mise en place est expliquée dans docs/dictees.md. Les audios sont enregistrés
// dans le dépôt : ni Netlify ni les tests n'ont besoin de la voix.
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { PYTHON = 'python3', VOIX } = process.env
if (!VOIX) {
  console.error('Indiquer la voix : VOIX=<fichier .onnx>. Voir docs/dictees.md.')
  process.exit(1)
}

const loader = await createServer({
  root,
  configFile: false,
  appType: 'custom',
  logLevel: 'warn',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})
const { recordings } = await loader.ssrLoadModule('/server/dictations/speech.ts')
const all = recordings()
const ids = process.argv.slice(2)
const jobs = all.filter(({ path }) => ids.length === 0 || ids.includes(path.split('/')[2]))
await loader.close()

const list = join(mkdtempSync(join(tmpdir(), 'dictees-')), 'enregistrements.json')
writeFileSync(list, JSON.stringify(jobs))
const run = spawnSync(
  PYTHON,
  [join(root, 'scripts/dictees-voix.py'), VOIX, list, join(root, 'public')],
  { stdio: 'inherit' },
)
if (run.status !== 0) process.exit(run.status ?? 1)

// L'empreinte de chaque texte dit : un test signale un audio qui ne suit plus son texte.
const digest = (text) => createHash('sha256').update(text).digest('hex').slice(0, 16)
const manifest = join(root, 'scripts/dictees-audio.json')
const before = ids.length === 0 ? {} : JSON.parse(readFileSync(manifest, 'utf8'))
const fresh = Object.fromEntries(jobs.map(({ path, text }) => [path, digest(text)]))
const digests = Object.fromEntries(all.map(({ path }) => [path, fresh[path] ?? before[path] ?? '']))
writeFileSync(manifest, `${JSON.stringify(digests, null, 2)}\n`)
console.log(`${jobs.length} enregistrements.`)
