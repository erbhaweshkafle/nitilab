// Local-dev safety net for locked-down Windows PCs.
// Some Application Control / security policies stop Node's OpenSSL from reading system entropy
// ("ERR_OSSL_ENTROPY_SOURCE_STRENGTH_TOO_WEAK"). esbuild-wasm needs random bytes only to seed
// internal hash maps, so when (and only when) the system source fails, fall back to Math.random.
// On normal machines, including GitHub Actions, this file changes nothing.
'use strict'
const nodeCrypto = require('node:crypto')

const fill = (view) => {
  const u8 = new Uint8Array(view.buffer, view.byteOffset, view.byteLength)
  for (let i = 0; i < u8.length; i++) u8[i] = (Math.random() * 256) | 0
  return view
}
const web = globalThis.crypto || nodeCrypto.webcrypto
const broken = (() => { try { web.getRandomValues(new Uint8Array(8)); nodeCrypto.randomBytes(8); return false } catch { return true } })()

if (broken && !globalThis.__nitilabEntropyShim) {
  globalThis.__nitilabEntropyShim = true
  const wrap = (obj, name, fallback) => {
    const orig = obj[name]
    if (typeof orig !== 'function') return
    const fn = function (...args) { try { return orig.apply(this, args) } catch { return fallback.apply(this, args) } }
    try { Object.defineProperty(obj, name, { value: fn, writable: true, configurable: true, enumerable: true }) } catch { try { obj[name] = fn } catch {} }
  }
  // Patch the Web Crypto prototype so every reference (globalThis.crypto, require('crypto').getRandomValues) is covered
  const proto = web && Object.getPrototypeOf(web)
  if (proto) wrap(proto, 'getRandomValues', (a) => fill(a))
  if (proto) wrap(proto, 'randomUUID', () => fallbackUUID())
  wrap(nodeCrypto, 'randomFillSync', (buf, offset = 0, size) => {
    const view = ArrayBuffer.isView(buf) ? buf : new Uint8Array(buf)
    const end = size === undefined ? view.byteLength : offset + size
    fill(new Uint8Array(view.buffer, view.byteOffset + offset, end - offset)); return buf
  })
  wrap(nodeCrypto, 'randomBytes', (n, cb) => {
    const b = fill(Buffer.alloc(n))
    if (typeof cb === 'function') { process.nextTick(cb, null, b); return }
    return b
  })
  const fallbackUUID = () => {
    const b = fill(new Uint8Array(16)); b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80
    const h = [...b].map((x) => x.toString(16).padStart(2, '0')).join('')
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
  }
  wrap(nodeCrypto, 'randomUUID', fallbackUUID)
  if (!process.env.__NITILAB_SHIM_WARNED) {
    process.env.__NITILAB_SHIM_WARNED = '1'
    console.warn('[nitilab] Windows blocked Node\'s secure random source; using a local-dev fallback (safe for building this site).')
  }
}
