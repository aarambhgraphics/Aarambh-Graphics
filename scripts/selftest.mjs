// Quick checks for the logic that decides where enquiries go. Run: npm test
import assert from 'node:assert/strict'
import { waHref, waNumber } from '../src/lib/whatsapp.ts'
import { formatPrice, validateEnquiry } from '../src/lib/utils.ts'

assert.equal(waHref(null, 'hi'), '#contact') // no number → contact form, never a fake number
assert.equal(waHref('+91 98765 43210', 'a b'), 'https://wa.me/919876543210?text=a%20b')
assert.equal(waNumber('+91-98765-43210'), '919876543210')
assert.equal(formatPrice(null), 'On request')
assert.match(formatPrice(34999), /34,999/)
const ok = { name: 'A', phone: '+91 98765 43210', email: '', message: 'Hello' }
assert.deepEqual(validateEnquiry(ok), {})
assert.ok(validateEnquiry({ ...ok, phone: '12' }).phone)
assert.ok(validateEnquiry({ ...ok, email: 'nope' }).email)
assert.ok(validateEnquiry({ ...ok, message: '  ' }).message)
assert.deepEqual(Object.keys(validateEnquiry({ name: '', phone: '', email: '', message: '' })), ['name', 'phone', 'message'])
console.log('selftest ok')

// aperture geometry: one closed path per blade, first vertex sits on the opening radius
import { irisPaths } from '../src/lib/iris.ts'
const open = irisPaths(40, 0, 7)
assert.equal(open.length, 7)
assert.ok(open.every((p) => p.startsWith('M') && p.endsWith('Z')))
assert.ok(open[0].startsWith('M40.00 0.00'))
assert.ok(irisPaths(0).every((p) => !p.includes('NaN'))) // fully closed must not divide by zero
console.log('iris ok')
