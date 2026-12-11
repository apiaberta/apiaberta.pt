import assert from 'node:assert/strict'
import test from 'node:test'
import {
  formatLocalidade,
  localitiesList,
  buildStreets,
  shouldShowStreetLocalidade,
  streetsToShow,
  postalScalarFields,
} from './postalDisplay.js'

const POSTAL_2630 = {
  Distrito: 'Lisboa',
  Concelho: 'Arruda dos Vinhos',
  Localidade: ['Alcareia', 'Arranhó'],
  'Designação Postal': 'ARRANHÓ',
  partes: [
    { Artéria: 'Rua Principal', Localidade: 'Alcareia', Local: '' },
    { Artéria: 'Rua 25 de Abril', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Rua do Moinho', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Travessa do Moinho', Localidade: 'Arranhó', Local: '' },
    { Artéria: 'Travessa do Moinho', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Rua 30 de Dezembro', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Estrada Municipal 531', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Rua Alto das Mós', Localidade: 'Arranhó', Local: '' },
    { Artéria: 'Rua da República', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Casal da Ribeira', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Rua da Funcheira', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Travessa do Jogo', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Rua de São Geraldo', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Travessa da Colectividade', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Rua 1º de Maio', Localidade: 'Arranhó', Local: 'A-do-Baço' },
    { Artéria: 'Rua do Pizão', Localidade: 'Arranhó', Local: 'A-do-Baço' },
  ],
  ruas: ['R PRINCIPAL', 'R 25 DE ABRIL'],
}

test('formatLocalidade joins arrays and keeps strings', () => {
  assert.equal(formatLocalidade(['Alcareia', 'Arranhó']), 'Alcareia, Arranhó')
  assert.equal(formatLocalidade(['Alcareia', '', 'Arranhó', null]), 'Alcareia, Arranhó')
  assert.equal(formatLocalidade('Lisboa'), 'Lisboa')
  assert.equal(formatLocalidade(['  ']), null)
  assert.equal(formatLocalidade([]), null)
  assert.equal(formatLocalidade(null), null)
})

test('localitiesList filters empty entries', () => {
  assert.deepEqual(localitiesList(['Alcareia', 'Arranhó']), ['Alcareia', 'Arranhó'])
  assert.deepEqual(localitiesList('Lisboa'), ['Lisboa'])
  assert.deepEqual(localitiesList(['', 'Arranhó']), ['Arranhó'])
})

test('buildStreets prefers arruamentos when present', () => {
  const streets = buildStreets({
    arruamentos: [
      { arteria: 'Rua Principal', localidade: 'Alcareia' },
      { arteria: 'Rua 25 de Abril', localidade: 'Arranhó', local: 'A-do-Baço' },
    ],
    partes: [{ Artéria: 'Ignored' }],
    ruas: ['Ignored'],
  })
  assert.deepEqual(streets, [
    { arteria: 'Rua Principal', localidade: 'Alcareia' },
    { arteria: 'Rua 25 de Abril', localidade: 'Arranhó', local: 'A-do-Baço' },
  ])
})

test('buildStreets falls through empty arruamentos to partes', () => {
  const streets = buildStreets({
    arruamentos: [],
    partes: [{ Artéria: 'Rua dos Açores', Local: '' }],
    ruas: ['R ACORES'],
  })
  assert.deepEqual(streets, [{ arteria: 'Rua dos Açores' }])
})

test('buildStreets derives from partes, dedupes and keeps non-empty local', () => {
  const streets = buildStreets(POSTAL_2630)
  assert.equal(streets.length, 15)
  assert.deepEqual(streets[0], { arteria: 'Rua Principal', localidade: 'Alcareia' })
  const travessa = streets.find((street) => street.arteria === 'Travessa do Moinho')
  assert.deepEqual(travessa, {
    arteria: 'Travessa do Moinho',
    localidade: 'Arranhó',
    local: 'A-do-Baço',
  })
  assert.equal(streets.filter((street) => street.arteria === 'Travessa do Moinho').length, 1)
})

test('buildStreets falls back to deduplicated ruas', () => {
  const streets = buildStreets({
    ruas: ['R PRINCIPAL', 'R PRINCIPAL', 'R 25 DE ABRIL', ''],
  })
  assert.deepEqual(streets, [
    { arteria: 'R PRINCIPAL' },
    { arteria: 'R 25 DE ABRIL' },
  ])
})

test('shouldShowStreetLocalidade when multiple localities or mismatch', () => {
  const multi = ['Alcareia', 'Arranhó']
  assert.equal(shouldShowStreetLocalidade({ arteria: 'Rua Principal', localidade: 'Alcareia' }, multi), true)
  assert.equal(shouldShowStreetLocalidade({ arteria: 'Rua dos Açores' }, ['Lisboa']), false)
  assert.equal(shouldShowStreetLocalidade({ arteria: 'Rua X', localidade: 'Lisboa' }, ['Lisboa']), false)
  assert.equal(shouldShowStreetLocalidade({ arteria: 'Rua X', localidade: 'Alcareia' }, ['Lisboa']), true)
  assert.equal(shouldShowStreetLocalidade({ arteria: 'Rua X', localidade: 'Alcareia' }, []), true)
})

test('streetsToShow collapses only above 10 items', () => {
  const ten = Array.from({ length: 10 }, (_, i) => ({ arteria: `Rua ${i}` }))
  const fifteen = Array.from({ length: 15 }, (_, i) => ({ arteria: `Rua ${i}` }))
  assert.equal(streetsToShow(ten, false).length, 10)
  assert.equal(streetsToShow(fifteen, false).length, 8)
  assert.equal(streetsToShow(fifteen, true).length, 15)
})

test('postalScalarFields formats locality arrays', () => {
  const fields = postalScalarFields(POSTAL_2630)
  assert.deepEqual(fields.find((field) => field.label === 'Localidade'), {
    label: 'Localidade',
    value: 'Alcareia, Arranhó',
  })
  assert.equal(fields.find((field) => field.label === 'Artérias'), undefined)
})
