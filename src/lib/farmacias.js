/** Normalise `/v1/farmacias` list payloads: `{ data }`, `{ pharmacies }`, or a raw array. */
export function extractPharmacies(payload) {
  if (Array.isArray(payload)) return payload.filter((item) => item && typeof item === 'object')
  if (!payload || typeof payload !== 'object') return []
  for (const key of ['data', 'pharmacies', 'items', 'results']) {
    if (Array.isArray(payload[key])) {
      return payload[key].filter((item) => item && typeof item === 'object')
    }
  }
  return []
}

export function extractPagination(payload) {
  const meta = payload?.meta && typeof payload.meta === 'object'
    ? payload.meta
    : payload?.pagination && typeof payload.pagination === 'object'
      ? payload.pagination
      : {}
  const page = Number(meta.page) || 1
  const limit = Number(meta.limit) || 0
  const total = Number(meta.total) || 0
  const pages = Number(meta.pages) || (limit > 0 && total > 0 ? Math.ceil(total / limit) : 1)
  return { page, limit, total, pages: Math.max(1, pages) }
}

export function pickFarmaciasStats(payload) {
  const root = payload && typeof payload === 'object' ? payload : {}
  const stats = root.stats && typeof root.stats === 'object' ? root.stats : root
  return {
    pharmacies: firstNumber(stats.pharmacies, stats.total_pharmacies, stats.total, root.pharmacies),
    onDuty: firstNumber(stats.on_duty, stats.onDuty, stats.servico, root.on_duty),
    shiftDay: firstString(stats.shift_day, stats.shiftDay, stats.day, root.shift_day),
    lastServiceSync: firstString(stats.last_service_sync, root.last_service_sync),
    lastCatalogSync: firstString(stats.last_catalog_sync, root.last_catalog_sync),
  }
}

export function pharmacyMatchesQuery(pharmacy, query) {
  const q = String(query ?? '').trim().toLowerCase()
  if (!q) return true
  const hay = [
    pharmacy?.name,
    pharmacy?.nome,
    pharmacy?.municipality,
    pharmacy?.concelho,
    pharmacy?.municipio,
    pharmacy?.town,
    pharmacy?.locality,
    pharmacy?.localidade,
    pharmacy?.district,
    pharmacy?.distrito,
    pharmacy?.street,
    pharmacy?.morada,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
  return hay.includes(q)
}

export function pharmacyId(pharmacy, index = 0) {
  return String(pharmacy?.pharmacy_id ?? pharmacy?.id ?? pharmacy?.license_number ?? `pharmacy-${index}`)
}

export function pharmacyName(pharmacy) {
  return pharmacy?.name || pharmacy?.nome || 'Farmácia'
}

export function pharmacyMunicipality(pharmacy) {
  return pharmacy?.municipality || pharmacy?.concelho || pharmacy?.municipio || ''
}

export function pharmacyDistrict(pharmacy) {
  return pharmacy?.district || pharmacy?.distrito || ''
}

export function pharmacyAddress(pharmacy) {
  const street = pharmacy?.street || pharmacy?.morada || pharmacy?.address || ''
  const town = pharmacy?.town || pharmacy?.locality || pharmacy?.localidade || ''
  return [street, town].map((part) => String(part).trim()).filter(Boolean).join(', ')
}

export function pharmacyShift(pharmacy) {
  return pharmacy?.shift || pharmacy?.turno || pharmacy?.service || ''
}

export function pharmacyCoords(pharmacy) {
  const lat = pharmacy?.latitude ?? pharmacy?.lat ?? pharmacy?.coords?.lat
  const lng = pharmacy?.longitude ?? pharmacy?.lng ?? pharmacy?.lon ?? pharmacy?.coords?.lng
  const latN = Number(lat)
  const lngN = Number(lng)
  if (!Number.isFinite(latN) || !Number.isFinite(lngN)) return null
  return { lat: latN, lng: lngN }
}

function firstNumber(...values) {
  for (const value of values) {
    const n = Number(value)
    if (value !== null && value !== undefined && value !== '' && Number.isFinite(n)) return n
  }
  return null
}

function firstString(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value
  }
  return null
}
