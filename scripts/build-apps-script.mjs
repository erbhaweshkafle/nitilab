// Generates apps-script/Code.gs from apps-script/Code.template.gs + src/data/forms.json,
// so the website and the Google Apps Script always validate the same fields.
import { readFileSync, writeFileSync } from 'node:fs'
const forms = JSON.parse(readFileSync('src/data/forms.json', 'utf8'))
// The server only needs what it validates and stores
const slim = Object.fromEntries(Object.entries(forms).map(([k, f]) => [k, {
  title: f.title, sheet: f.sheet,
  ...(f.notify ? { notify: true } : {}), ...(f.dedupe ? { dedupe: f.dedupe } : {}),
  ...(f.minMs != null ? { minMs: f.minMs } : {}), ...(f.onePerClient ? { onePerClient: true } : {}), ...(f.botCheck ? { botCheck: true } : {}),
  fields: f.fields.map((x) => ({ name: x.name, type: x.type, ...(x.label ? { label: x.label.replace(/ \(optional.*\)$/, '') } : {}), ...(x.required ? { required: true } : {}), ...(x.max ? { max: x.max } : {}), ...(x.options ? { options: x.options } : {}) }))
}]))
const tpl = readFileSync('apps-script/Code.template.gs', 'utf8')
writeFileSync('apps-script/Code.gs', tpl.replace('/*__FORMS__*/', JSON.stringify(slim, null, 2)))
console.log(`apps-script/Code.gs written (${Object.keys(slim).length} forms)`)
