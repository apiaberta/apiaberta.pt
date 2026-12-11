import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, Clock, MapPin, Pill, RefreshCw, Search } from 'lucide-react'
import {
  extractPagination,
  extractPharmacies,
  pharmacyAddress,
  pharmacyCoords,
  pharmacyDistrict,
  pharmacyId,
  pharmacyMatchesQuery,
  pharmacyMunicipality,
  pharmacyName,
  pharmacyShift,
  pickFarmaciasStats,
} from '../lib/farmacias.js'

const BASE = 'https://api.apiaberta.pt/v1/farmacias'
const DOCS_URL = 'https://app.apiaberta.pt/docs/farmacias'
const INFARMED_URL = 'https://extranet.infarmed.pt/LicenciamentoMais-fo/pages/public/listaFarmacias.xhtml'
const LINHA1400_URL = 'https://www.1400safe.pt/'
const PAGE_SIZE = 100
const VISIBLE_STEP = 40

function formatShiftDay(value) {
  if (!value) return '—'
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T12:00:00` : value
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('pt-PT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Lisbon',
  })
}

function formatDateTime(iso) {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleString('pt-PT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Lisbon',
  })
}

function shiftStyle(shift) {
  const text = String(shift || '').toLowerCase()
  if (text.includes('24h')) return { bg: '#ECFDF5', color: '#047857', border: '#A7F3D0' }
  if (text.includes('1400') || text.includes('chamada')) return { bg: '#FFFBEB', color: '#B45309', border: '#FDE68A' }
  if (text.includes('21h') || text.includes('assistência') || text.includes('assistencia')) {
    return { bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' }
  }
  return { bg: '#F8FAFC', color: '#475569', border: '#E2E8F0' }
}

async function fetchAllOnDuty() {
  const all = []
  let page = 1
  let pages = 1

  do {
    const res = await fetch(`${BASE}/servico?page=${page}&limit=${PAGE_SIZE}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const json = await res.json()
    const batch = extractPharmacies(json)
    all.push(...batch)
    const pagination = extractPagination(json)
    pages = pagination.pages
    if (batch.length === 0) break
    if (!json?.meta && batch.length < PAGE_SIZE) break
    page += 1
  } while (page <= pages && page <= 30)

  return all
}

export default function DadosFarmacias() {
  const [meta, setMeta] = useState(null)
  const [pharmacies, setPharmacies] = useState([])
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(VISIBLE_STEP)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const [metaRes, list] = await Promise.all([
        fetch(`${BASE}/meta`).then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`)
          return res.json()
        }),
        fetchAllOnDuty(),
      ])
      setMeta(metaRes)
      setPharmacies(list)
      setVisible(VISIBLE_STEP)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const stats = pickFarmaciasStats(meta)
  const filtered = useMemo(
    () => pharmacies.filter((pharmacy) => pharmacyMatchesQuery(pharmacy, query)),
    [pharmacies, query],
  )
  const shown = filtered.slice(0, visible)
  const lastSync = formatDateTime(stats.lastServiceSync)

  const statsData = [
    {
      label: 'Farmácias no catálogo',
      value: stats.pharmacies != null ? stats.pharmacies.toLocaleString('pt-PT') : '—',
      color: '#0D9488',
    },
    {
      label: 'De serviço hoje',
      value: stats.onDuty != null ? stats.onDuty.toLocaleString('pt-PT') : pharmacies.length.toLocaleString('pt-PT'),
      color: '#DC2626',
    },
    {
      label: 'Turno',
      value: formatShiftDay(stats.shiftDay),
      color: '#1D4ED8',
      small: true,
    },
  ]

  return (
    <div className="pt-16 min-h-screen" style={{ background: '#FAFAFA' }}>
      <div style={{ background: '#0F172A', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <Link
            to="/dados"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              color: '#64748B', textDecoration: 'none', fontSize: '0.9rem', marginBottom: '1.5rem',
            }}
          >
            <ArrowLeft size={16} />
            Dados
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <div style={{ background: '#0D9488', borderRadius: '0.75rem', padding: '0.625rem', display: 'flex' }}>
              <Pill size={24} color="white" />
            </div>
            <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.25rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.03em' }}>
              Farmácias de Serviço
            </h1>
          </div>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem' }}>
            Catálogo nacional de farmácias e farmácias de serviço do dia em Portugal.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#5EEAD4', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none',
                background: 'rgba(13,148,136,0.15)', border: '1px solid rgba(13,148,136,0.35)',
                borderRadius: '999px', padding: '0.35rem 0.85rem',
              }}
            >
              Documentação da API
            </a>
            {lastSync && (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                color: '#94A3B8', fontSize: '0.8rem',
              }}>
                <Clock size={13} />
                Actualizado: {lastSync}
              </span>
            )}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        {error && (
          <div style={{
            background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '0.875rem',
            padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.75rem',
            color: '#DC2626', marginBottom: '1.5rem',
          }}>
            <AlertTriangle size={20} />
            <span>Não foi possível carregar os dados ({error}).</span>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          {statsData.map((item) => (
            <div
              key={item.label}
              style={{
                background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
                padding: '1.25rem 1.5rem', textAlign: 'center',
              }}
            >
              {loading ? (
                <div style={{ height: '2rem', background: '#F1F5F9', borderRadius: '0.375rem', marginBottom: '0.5rem' }} />
              ) : (
                <div style={{
                  fontSize: item.small ? '1.05rem' : '1.75rem',
                  fontWeight: 900,
                  color: item.color,
                  marginBottom: '0.25rem',
                  textTransform: item.small ? 'capitalize' : 'none',
                  lineHeight: 1.25,
                }}>
                  {item.value}
                </div>
              )}
              <div style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: 600 }}>{item.label}</div>
            </div>
          ))}
        </div>

        <div style={{
          background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
          padding: '1.5rem', marginBottom: '1.5rem',
        }}>
          <h2 style={{
            fontWeight: 700, fontSize: '1rem', color: '#0F172A', marginBottom: '1rem',
            display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <Search size={18} color="#0D9488" />
            Procurar farmácia de serviço
          </h2>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setVisible(VISIBLE_STEP) }}
              placeholder="Município ou nome da farmácia"
              aria-label="Procurar por município ou nome da farmácia"
              style={{
                flex: '1', minWidth: '220px', padding: '0.625rem 1rem',
                border: '2px solid #E2E8F0', borderRadius: '0.625rem',
                fontSize: '0.95rem', outline: 'none', fontFamily: 'inherit',
              }}
              onFocus={(e) => { e.target.style.borderColor = '#0D9488' }}
              onBlur={(e) => { e.target.style.borderColor = '#E2E8F0' }}
            />
            <button
              type="button"
              onClick={load}
              disabled={loading}
              style={{
                padding: '0.625rem 1.25rem', background: '#0D9488', color: 'white',
                border: 'none', borderRadius: '0.625rem', fontWeight: 700,
                fontSize: '0.9rem', cursor: loading ? 'wait' : 'pointer',
                fontFamily: 'inherit', opacity: loading ? 0.7 : 1,
                display: 'flex', alignItems: 'center', gap: '0.5rem',
              }}
            >
              <RefreshCw size={16} style={loading ? { animation: 'spin 1s linear infinite' } : undefined} />
              Actualizar
            </button>
          </div>
          {!loading && (
            <p style={{ color: '#64748B', fontSize: '0.85rem', margin: '0.85rem 0 0' }}>
              {filtered.length.toLocaleString('pt-PT')} farmácia{filtered.length === 1 ? '' : 's'} de serviço
              {query.trim() ? ` para «${query.trim()}»` : ''}
            </p>
          )}
        </div>

        {loading && pharmacies.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#64748B' }}>
            <RefreshCw size={28} style={{ animation: 'spin 1s linear infinite', marginBottom: '0.75rem' }} />
            <p>A carregar farmácias de serviço...</p>
          </div>
        )}

        {!loading && filtered.length === 0 && !error && (
          <div style={{
            background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
            padding: '2.5rem 1.5rem', textAlign: 'center', color: '#64748B',
          }}>
            Sem resultados para esta pesquisa.
          </div>
        )}

        {shown.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
            {shown.map((pharmacy, index) => {
              const shift = pharmacyShift(pharmacy)
              const colors = shiftStyle(shift)
              const coords = pharmacyCoords(pharmacy)
              const municipality = pharmacyMunicipality(pharmacy)
              const district = pharmacyDistrict(pharmacy)
              const address = pharmacyAddress(pharmacy)
              return (
                <article
                  key={pharmacyId(pharmacy, index)}
                  style={{
                    background: 'white', border: '1px solid #E2E8F0', borderRadius: '0.875rem',
                    padding: '1rem 1.25rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#0F172A' }}>
                        {pharmacyName(pharmacy)}
                      </h3>
                      <div style={{
                        display: 'flex', alignItems: 'center', gap: '0.35rem',
                        color: '#64748B', fontSize: '0.85rem', marginTop: '0.3rem',
                      }}>
                        <MapPin size={13} />
                        {[municipality, district].filter(Boolean).join(' · ') || 'Portugal'}
                      </div>
                      {address && (
                        <p style={{ margin: '0.3rem 0 0', color: '#475569', fontSize: '0.85rem' }}>{address}</p>
                      )}
                    </div>
                    {shift && (
                      <span style={{
                        background: colors.bg, color: colors.color, border: `1px solid ${colors.border}`,
                        borderRadius: '999px', padding: '0.25rem 0.7rem',
                        fontSize: '0.75rem', fontWeight: 700, height: 'fit-content',
                      }}>
                        {shift}
                      </span>
                    )}
                  </div>
                  {coords && (
                    <a
                      href={`https://www.openstreetmap.org/?mlat=${coords.lat}&mlon=${coords.lng}#map=16/${coords.lat}/${coords.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-block', marginTop: '0.55rem', color: '#0D9488', fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none' }}
                    >
                      Ver no mapa
                    </a>
                  )}
                </article>
              )
            })}
          </div>
        )}

        {filtered.length > visible && (
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <button
              type="button"
              onClick={() => setVisible((n) => n + VISIBLE_STEP)}
              style={{
                padding: '0.6rem 1.25rem', background: 'white', color: '#0D9488',
                border: '1px solid #99F6E4', borderRadius: '0.625rem', fontWeight: 700,
                fontSize: '0.9rem', cursor: 'pointer', fontFamily: 'inherit',
              }}
            >
              Mostrar mais ({filtered.length - visible} restantes)
            </button>
          </div>
        )}

        <div style={{
          background: '#F8FAFC', border: '1px solid #E2E8F0',
          borderRadius: '0.875rem', padding: '1.25rem 1.5rem', marginBottom: '1.5rem',
        }}>
          <p style={{ color: '#475569', fontSize: '0.85rem', margin: '0 0 0.625rem 0' }}>
            <strong>Endpoint de exemplo:</strong>
          </p>
          <code style={{
            display: 'block', color: '#0F766E', background: '#F0FDFA',
            padding: '0.5rem 0.875rem', borderRadius: '0.375rem',
            fontSize: '0.85rem', wordBreak: 'break-all', marginBottom: '0.85rem',
          }}>
            GET https://api.apiaberta.pt/v1/farmacias/servico
          </code>
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0D9488', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none' }}
          >
            Documentação completa em app.apiaberta.pt/docs/farmacias →
          </a>
        </div>

        <div style={{ textAlign: 'center', color: '#94A3B8', fontSize: '0.82rem', lineHeight: 1.7 }}>
          Fontes:{' '}
          <a href={INFARMED_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#0D9488', textDecoration: 'none' }}>
            INFARMED
          </a>
          {' '}·{' '}
          <a href={LINHA1400_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#0D9488', textDecoration: 'none' }}>
            Linha 1400 / ANF
          </a>
          <br />
          Catálogo Infarmed (alvarás) · Farmácias de serviço do dia (9h–9h, hora de Lisboa)
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
