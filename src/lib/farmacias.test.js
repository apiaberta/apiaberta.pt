import assert from 'node:assert/strict'
import test from 'node:test'
import {
  extractPharmacies,
  extractPagination,
  pickFarmaciasStats,
  pharmacyMatchesQuery,
  pharmacyId,
  pharmacyName,
  pharmacyMunicipality,
  pharmacyAddress,
  pharmacyCoords,
} from './farmacias.js'

const sample = {
  pharmacy_id: '2551',
  name: 'Farmácia Alla',
  street: 'Rua Luis de Camões 8',
  town: 'Águeda',
  municipality: 'Águeda',
  district: 'Aveiro',
  latitude: 40.57,
  longitude: -8.44,
  shift: 'Serviço 24h',
}

test('extractPharmacies reads { data }', () => {
  assert.equal(extractPharmacies({ data: [sample] }).length, 1)
})

test('extractPharmacies reads { pharmacies }', () => {
  assert.equal(extractPharmacies({ pharmacies: [sample] })[0].name, 'Farmácia Alla')
})

test('extractPharmacies reads a raw array', () => {
  assert.equal(extractPharmacies([sample, null]).length, 1)
})

test('extractPharmacies returns [] for unknown shapes', () => {
  assert.deepEqual(extractPharmacies(null), [])
  assert.deepEqual(extractPharmacies({ ok: true }), [])
})

test('extractPagination uses meta.pages or derives from total/limit', () => {
  assert.equal(extractPagination({ meta: { page: 2, limit: 100, total: 515, pages: 6 } }).pages, 6)
  assert.equal(extractPagination({ meta: { page: 1, limit: 100, total: 515 } }).pages, 6)
})

test('pickFarmaciasStats reads nested stats', () => {
  const stats = pickFarmaciasStats({
    stats: { pharmacies: 2802, on_duty: 515, shift_day: '2026-12-11' },
  })
  assert.equal(stats.pharmacies, 2802)
  assert.equal(stats.onDuty, 515)
  assert.equal(stats.shiftDay, '2026-12-11')
})

test('pickFarmaciasStats reads camelCase and top-level fields', () => {
  const stats = pickFarmaciasStats({ pharmacies: 10, onDuty: 3, shiftDay: '2026-01-01' })
  assert.equal(stats.pharmacies, 10)
  assert.equal(stats.onDuty, 3)
  assert.equal(stats.shiftDay, '2026-01-01')
})

test('pharmacyMatchesQuery filters by municipality or name', () => {
  assert.equal(pharmacyMatchesQuery(sample, 'águeda'), true)
  assert.equal(pharmacyMatchesQuery(sample, 'Alla'), true)
  assert.equal(pharmacyMatchesQuery(sample, 'Lisboa'), false)
  assert.equal(pharmacyMatchesQuery(sample, ''), true)
})

test('pharmacy display helpers', () => {
  assert.equal(pharmacyId(sample), '2551')
  assert.equal(pharmacyName(sample), 'Farmácia Alla')
  assert.equal(pharmacyMunicipality(sample), 'Águeda')
  assert.equal(pharmacyAddress(sample), 'Rua Luis de Camões 8, Águeda')
  assert.deepEqual(pharmacyCoords(sample), { lat: 40.57, lng: -8.44 })
})
