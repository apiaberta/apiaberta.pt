/** Format Localidade from the geo postal API: string or array of strings. */
export function formatLocalidade(value) {
  if (value == null) return null
  if (Array.isArray(value)) {
    const parts = value.map((item) => String(item ?? '').trim()).filter(Boolean)
    return parts.length ? parts.join(', ') : null
  }
  const text = String(value).trim()
  return text || null
}

export function localitiesList(value) {
  if (value == null) return []
  if (Array.isArray(value)) {
    return value.map((item) => String(item ?? '').trim()).filter(Boolean)
  }
  const text = String(value).trim()
  return text ? [text] : []
}

export function pickLocalidadeRaw(data) {
  if (!data || typeof data !== 'object') return undefined
  return data.locality || data.localidade || data.place || data.Localidade
}

function trimField(...candidates) {
  for (const candidate of candidates) {
    if (candidate == null) continue
    const text = String(candidate).trim()
    if (text) return text
  }
  return ''
}

function streetsFromArruamentos(arruamentos) {
  if (!Array.isArray(arruamentos) || arruamentos.length === 0) return []
  const streets = []
  for (const item of arruamentos) {
    if (typeof item === 'string') {
      const arteria = item.trim()
      if (arteria) streets.push({ arteria })
      continue
    }
    const arteria = trimField(item?.arteria, item?.Artéria, item?.Arteria)
    if (!arteria) continue
    const localidade = trimField(item?.localidade, item?.Localidade)
    const local = trimField(item?.local, item?.Local)
    streets.push({
      arteria,
      ...(localidade ? { localidade } : {}),
      ...(local ? { local } : {}),
    })
  }
  return streets
}

function streetsFromPartes(partes) {
  if (!Array.isArray(partes) || partes.length === 0) return []
  const seen = new Map()
  const streets = []
  for (const parte of partes) {
    const arteria = trimField(parte?.Artéria, parte?.arteria, parte?.Arteria)
    if (!arteria) continue
    const localidade = trimField(parte?.Localidade, parte?.localidade)
    const local = trimField(parte?.Local, parte?.local)
    const key = `${arteria.toLowerCase()}|${localidade.toLowerCase()}`
    if (seen.has(key)) {
      const existing = streets[seen.get(key)]
      if (local && !existing.local) existing.local = local
      continue
    }
    seen.set(key, streets.length)
    streets.push({
      arteria,
      ...(localidade ? { localidade } : {}),
      ...(local ? { local } : {}),
    })
  }
  return streets
}

function streetsFromRuas(ruas) {
  if (!Array.isArray(ruas) || ruas.length === 0) return []
  const seen = new Set()
  const streets = []
  for (const rua of ruas) {
    const arteria = typeof rua === 'string'
      ? rua.trim()
      : trimField(rua?.arteria, rua?.Artéria, rua?.Arteria, rua?.rua, rua?.Rua)
    if (!arteria) continue
    const key = arteria.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    streets.push({ arteria })
  }
  return streets
}

/**
 * Prefer arruamentos, then partes (deduped by arteria+localidade), then ruas.
 */
export function buildStreets(data) {
  if (!data || typeof data !== 'object') return []
  const fromArruamentos = streetsFromArruamentos(data.arruamentos)
  if (fromArruamentos.length) return fromArruamentos
  const fromPartes = streetsFromPartes(data.partes)
  if (fromPartes.length) return fromPartes
  return streetsFromRuas(data.ruas)
}

/** Show street localidade when it distinguishes this street from the postcode. */
export function shouldShowStreetLocalidade(street, localities) {
  const localidade = street?.localidade
  if (!localidade) return false
  if (localities.length !== 1) return true
  return localidade.toLowerCase() !== localities[0].toLowerCase()
}

export const STREET_COLLAPSE_MAX = 10
export const STREET_PREVIEW_COUNT = 8

export function streetsToShow(streets, expanded, {
  maxUncollapsed = STREET_COLLAPSE_MAX,
  preview = STREET_PREVIEW_COUNT,
} = {}) {
  if (!Array.isArray(streets) || streets.length === 0) return []
  if (expanded || streets.length <= maxUncollapsed) return streets
  return streets.slice(0, preview)
}

export function postalScalarFields(data) {
  if (!data || typeof data !== 'object') return []
  return [
    { label: 'Distrito', value: data.district || data.distrito || data.Distrito },
    { label: 'Concelho', value: data.municipality || data.concelho || data.Concelho },
    { label: 'Localidade', value: formatLocalidade(pickLocalidadeRaw(data)) },
    { label: 'Designação Postal', value: data['Designação Postal'] || data.designacaoPostal || data.postalDesignation },
  ].filter((field) => field.value)
}
