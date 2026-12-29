/** Helpers for `/v1/fundos-eu` payloads used by `/dados/fundos-eu`. */

export const FONTE_LABELS = {
  pt2020: 'Portugal 2020',
  'react-eu': 'REACT-EU',
  mar2020: 'MAR 2020',
  pt2030: 'Portugal 2030',
  prr: 'PRR',
}

export function fonteLabel(fonte) {
  return FONTE_LABELS[fonte] || fonte || '—'
}

export function pickFundosEuStats(payload) {
  const root = payload && typeof payload === 'object' ? payload : {}
  const data = root.data && typeof root.data === 'object' && !Array.isArray(root.data)
    ? root.data
    : root
  return {
    projetos: firstNumber(data.projetos),
    entidades: firstNumber(data.entidades),
    nifsDistintos: firstNumber(data.nifs_distintos),
    empresas: firstNumber(data.empresas),
    organismosPublicos: firstNumber(data.organismos_publicos),
    outros: firstNumber(data.outros),
    nifsInvalidos: firstNumber(data.nifs_invalidos),
    individuosAnonimizados: firstNumber(data.participacoes_individuos_anonimizados),
    atualizadoEm: firstString(data.atualizado_em),
    porFonte: Array.isArray(data.por_fonte) ? data.por_fonte.filter((row) => row && typeof row === 'object') : [],
  }
}

export function extractList(payload) {
  if (Array.isArray(payload)) return payload.filter((item) => item && typeof item === 'object')
  if (!payload || typeof payload !== 'object') return []
  if (Array.isArray(payload.data)) return payload.data.filter((item) => item && typeof item === 'object')
  return []
}

export function extractPagination(payload) {
  const meta = payload?.meta && typeof payload.meta === 'object' ? payload.meta : {}
  const page = Number(meta.page) || 1
  const limit = Number(meta.limit) || 0
  const total = Number(meta.total) || 0
  const pages = Number(meta.pages) || (limit > 0 && total > 0 ? Math.ceil(total / limit) : 1)
  return { page, limit, total, pages: Math.max(1, pages) }
}

export function formatEuro(value) {
  if (value == null || value === '') return '—'
  const n = Number(value)
  if (!Number.isFinite(n)) return '—'
  return n.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
}

export function formatCount(value) {
  if (value == null || value === '') return '—'
  const n = Number(value)
  if (!Number.isFinite(n)) return '—'
  return n.toLocaleString('pt-PT')
}

export function beneficiaryName(row) {
  return firstString(row?.nome, Array.isArray(row?.nomes) ? row.nomes[0] : null) || '—'
}

export function projectTitle(row) {
  const title = firstString(row?.titulo)
  if (title && title !== '--') return title
  return firstString(row?.codigo_operacao, row?.id) || '—'
}

function firstNumber(...values) {
  for (const value of values) {
    if (value == null || value === '') continue
    const n = Number(value)
    if (Number.isFinite(n)) return n
  }
  return null
}

function firstString(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value.trim()
  }
  return null
}
