import assert from 'node:assert/strict'
import test from 'node:test'
import {
  pickFundosEuStats,
  extractList,
  extractPagination,
  fonteLabel,
  formatCount,
  beneficiaryName,
  projectTitle,
} from './fundosEu.js'

const statsPayload = {
  data: {
    projetos: 627682,
    entidades: 104038,
    nifs_distintos: 104005,
    empresas: 102496,
    organismos_publicos: 1039,
    outros: 503,
    nifs_invalidos: 33,
    participacoes_individuos_anonimizados: 444068,
    atualizado_em: '2026-12-29T20:35:38.486Z',
    por_fonte: [
      { fonte: 'prr', projetos: 425304, nifs_distintos: 43537 },
    ],
  },
}

test('pickFundosEuStats reads nested data from /stats', () => {
  const stats = pickFundosEuStats(statsPayload)
  assert.equal(stats.projetos, 627682)
  assert.equal(stats.entidades, 104038)
  assert.equal(stats.nifsDistintos, 104005)
  assert.equal(stats.empresas, 102496)
  assert.equal(stats.individuosAnonimizados, 444068)
  assert.equal(stats.porFonte.length, 1)
  assert.equal(stats.atualizadoEm, '2026-12-29T20:35:38.486Z')
})

test('extractList reads { data } arrays', () => {
  assert.equal(extractList({ data: [{ nif: '504972944' }, null] }).length, 1)
  assert.deepEqual(extractList(null), [])
})

test('extractPagination uses meta.pages or derives from total/limit', () => {
  assert.equal(extractPagination({ meta: { page: 1, limit: 20, total: 40, pages: 2 } }).pages, 2)
  assert.equal(extractPagination({ meta: { page: 1, limit: 20, total: 40 } }).pages, 2)
})

test('fonteLabel maps known sources', () => {
  assert.equal(fonteLabel('prr'), 'PRR')
  assert.equal(fonteLabel('react-eu'), 'REACT-EU')
  assert.equal(fonteLabel('outra'), 'outra')
})

test('display helpers', () => {
  assert.match(formatCount(627682), /627\D682/)
  assert.equal(formatCount(null), '—')
  assert.equal(beneficiaryName({ nome: 'AUTO TÁXIS LEAL, LDA' }), 'AUTO TÁXIS LEAL, LDA')
  assert.equal(projectTitle({ titulo: '--', codigo_operacao: 'MAR20-01' }), 'MAR20-01')
  assert.equal(projectTitle({ titulo: 'Dotar centros de saúde' }), 'Dotar centros de saúde')
})
